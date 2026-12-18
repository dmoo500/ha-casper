import { execFileSync } from "node:child_process";
import { strict as assert } from "node:assert";
import { randomBytes, randomUUID } from "node:crypto";
import { copyFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as sleep } from "node:timers/promises";
import { chromium } from "playwright";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const image = "ghcr.io/home-assistant/home-assistant:2026.12.2";
const suffix = randomUUID().slice(0, 8);
const network = `casper-screenshots-${suffix}`;
const proxyNetwork = `${network}-proxy-net`;
const homeAssistant = `${network}-ha`;
const proxy = `${network}-proxy`;
const profileId = "00000000-0000-4000-8000-000000000001";

const configuration = `homeassistant:
  name: CASPER Demo
  latitude: 46.948
  longitude: 7.447
  elevation: 540
  unit_system: metric
  time_zone: Europe/Zurich
  country: CH
frontend:
config:
http:
recorder:
  commit_interval: 1
logbook:
`;

function docker(...args) {
  return execFileSync("docker", args, {
    encoding: "utf8",
    stdio: "pipe",
  }).trim();
}

async function waitForHomeAssistant(base) {
  const deadline = Date.now() + 180_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${base}/api/onboarding`, {
        signal: AbortSignal.timeout(2000),
      });
      if (response.ok) return;
    } catch (error) {
      if (!(error instanceof TypeError) && error.name !== "TimeoutError")
        throw error;
    }
    await sleep(1000);
  }
  throw new Error("Timed out waiting for the isolated Home Assistant");
}

async function post(base, path, body, token, form = false) {
  const response = await fetch(`${base}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": form
        ? "application/x-www-form-urlencoded"
        : "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: form ? new URLSearchParams(body) : JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
  return response.json();
}

async function waitForRunning(base, token) {
  const deadline = Date.now() + 180_000;
  while (Date.now() < deadline) {
    const response = await fetch(`${base}/api/core/state`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok)
      throw new Error(`/api/core/state: HTTP ${response.status}`);
    const result = await response.json();
    if (result.state === "RUNNING") return;
    await sleep(1000);
  }
  throw new Error("Timed out waiting for Home Assistant to finish starting");
}

async function setupHomeAssistant(base) {
  const clientId = `${base}/`;
  const user = await post(base, "/api/onboarding/users", {
    name: "CASPER Demo",
    username: "demo",
    password: randomBytes(32).toString("hex"),
    client_id: clientId,
    language: "en",
  });
  const tokens = await post(
    base,
    "/auth/token",
    {
      grant_type: "authorization_code",
      code: user.auth_code,
      client_id: clientId,
    },
    null,
    true,
  );
  const token = tokens.access_token;
  for (const path of [
    "/api/onboarding/core_config",
    "/api/onboarding/analytics",
  ])
    await post(base, path, {}, token);
  await post(
    base,
    "/api/onboarding/integration",
    { client_id: clientId, redirect_uri: clientId },
    token,
  );
  const flow = await post(
    base,
    "/api/config/config_entries/flow",
    { handler: "casper_presence", show_advanced_options: false },
    token,
  );
  if (flow.type !== "form" || !flow.flow_id)
    throw new Error("CASPER configuration flow did not return a form");
  const created = await post(
    base,
    `/api/config/config_entries/flow/${flow.flow_id}`,
    {},
    token,
  );
  if (created.type !== "create_entry")
    throw new Error(`CASPER configuration failed: ${created.type}`);
  for (const [entityId, name, color] of [
    ["light.demo_living_room", "Living room light", [255, 190, 110]],
    ["light.demo_hallway", "Hallway light", [130, 180, 255]],
    ["light.demo_bedroom", "Bedroom light", [210, 160, 240]],
  ]) {
    await post(
      base,
      `/api/states/${entityId}`,
      {
        state: "on",
        attributes: {
          friendly_name: name,
          supported_color_modes: ["rgb"],
          color_mode: "rgb",
          rgb_color: color,
        },
      },
      token,
    );
  }
  return { tokens, clientId };
}

function seedPlan(base, token) {
  const entries = [
    [
      "00000000-0000-4000-8000-000000000101",
      "light.demo_living_room",
      0,
      420,
      120,
    ],
    ["00000000-0000-4000-8000-000000000102", "light.demo_hallway", 0, 570, 90],
    ["00000000-0000-4000-8000-000000000103", "light.demo_bedroom", 1, 480, 150],
    [
      "00000000-0000-4000-8000-000000000104",
      "light.demo_living_room",
      2,
      450,
      180,
    ],
    ["00000000-0000-4000-8000-000000000105", "light.demo_hallway", 3, 540, 120],
    ["00000000-0000-4000-8000-000000000106", "light.demo_bedroom", 4, 420, 120],
  ].map(([id, entity_id, day, start, duration]) => ({
    id,
    profile_id: profileId,
    entity_id,
    day,
    start,
    duration,
    jitter: 0,
    probability: 100,
    enabled: true,
    mode: "power",
    end_action: "off",
    script: "",
    media_id: "",
    media_type: "",
  }));
  return new Promise((resolvePromise, reject) => {
    const socket = new WebSocket(
      `${base.replace("http:", "ws:")}/api/websocket`,
    );
    let plan;
    const timer = setTimeout(() => {
      socket.close();
      reject(new Error("Timed out seeding the CASPER plan"));
    }, 30_000);
    function fail(message) {
      clearTimeout(timer);
      socket.close();
      reject(new Error(message));
    }
    socket.addEventListener("error", () =>
      fail("CASPER WebSocket connection failed"),
    );
    socket.addEventListener("message", (event) => {
      let message;
      try {
        message = JSON.parse(event.data);
      } catch (error) {
        fail(`Invalid CASPER WebSocket response: ${error.message}`);
        return;
      }
      if (message.type === "auth_required") {
        socket.send(JSON.stringify({ type: "auth", access_token: token }));
      } else if (message.type === "auth_invalid") {
        fail("CASPER WebSocket authentication failed");
      } else if (message.type === "auth_ok") {
        socket.send(JSON.stringify({ id: 1, type: "casper_presence/get" }));
      } else if (message.type === "result") {
        if (!message.success) {
          fail(
            `CASPER fixture request ${message.id} failed: ${message.error?.message}`,
          );
        } else if (message.id === 1) {
          plan = message.result;
          socket.send(
            JSON.stringify({
              id: 2,
              type: "casper_presence/set_schedule_enabled",
              enabled: false,
            }),
          );
        } else if (message.id === 2) {
          socket.send(
            JSON.stringify({
              id: 3,
              type: "casper_presence/save",
              revision: plan.revision,
              entries,
              windows: [],
              profiles: plan.profiles,
            }),
          );
        } else if (message.id === 3) {
          clearTimeout(timer);
          socket.close();
          resolvePromise();
        }
      }
    });
  });
}

async function capture(
  browser,
  base,
  auth,
  output,
  mobile,
  dashboard = false,
  history = false,
) {
  const context = await browser.newContext({
    locale: "en-US",
    timezoneId: "Europe/Zurich",
    viewport: mobile
      ? { width: 390, height: 844 }
      : { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
    hasTouch: mobile,
    isMobile: mobile,
  });
  try {
    await context.addInitScript(
      ({ base, clientId, tokens }) =>
        localStorage.setItem(
          "hassTokens",
          JSON.stringify({
            ...tokens,
            hassUrl: base,
            clientId,
            expires: Date.now() + tokens.expires_in * 1000,
          }),
        ),
      { base, ...auth },
    );
    const page = await context.newPage();
    await page.goto(`${base}/casper`, { waitUntil: "domcontentloaded" });
    const planningTab = page.getByRole("tab", { name: "Planning" });
    const previewTab = page.getByRole("tab", { name: "Preview" });
    const dashboardSummary = page.locator("casper-panel .dashboard");
    await dashboardSummary.waitFor();
    assert.equal(await page.getByRole("tab", { name: "Overview" }).count(), 0);
    await planningTab.waitFor();
    assert.equal(await planningTab.getAttribute("aria-selected"), "true");
    const tabsLayout = await planningTab.evaluate((button) => {
      const nav = button.closest(".panel-tabs");
      const main = button.closest("main");
      if (!nav || !main) throw new Error("CASPER navigation layout not found");
      const navBounds = nav.getBoundingClientRect();
      const mainBounds = main.getBoundingClientRect();
      return {
        offset: Math.abs(
          navBounds.x +
            navBounds.width / 2 -
            (mainBounds.x + mainBounds.width / 2),
        ),
        color: getComputedStyle(button).backgroundColor,
        primary: getComputedStyle(button)
          .getPropertyValue("--primary-color")
          .trim(),
      };
    });
    assert.ok(tabsLayout.offset < 1);
    assert.equal(tabsLayout.color, "rgb(24, 120, 123)");
    assert.equal(tabsLayout.primary, "#18787b");
    await planningTab.focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await previewTab.getAttribute("aria-selected"), "true");
    assert.equal(await dashboardSummary.isVisible(), true);
    await page.keyboard.press("Home");
    assert.equal(await planningTab.getAttribute("aria-selected"), "true");
    assert.equal(await previewTab.getAttribute("tabindex"), "-1");
    const section = page.locator("casper-panel section").filter({
      has: page.getByRole("heading", { name: "All entries" }),
    });
    await section
      .getByText("Living room light", { exact: true })
      .first()
      .waitFor();
    await page
      .getByText("Home Assistant is starting", { exact: true })
      .waitFor({
        state: "hidden",
        timeout: 30_000,
      });
    if (dashboard || mobile) {
      const profiles = page.locator("casper-panel section").filter({
        has: page.getByRole("heading", { name: "Profiles", exact: true }),
      });
      const selector = await profiles.locator(".ha-field").boundingBox();
      const newProfile = await profiles
        .getByRole("button", { name: "New profile" })
        .boundingBox();
      const rename = await profiles
        .getByRole("button", { name: "Rename profile" })
        .boundingBox();
      assert.ok(selector && newProfile && rename);
      assert.ok(newProfile.y - (selector.y + selector.height) >= 12);
      assert.equal(newProfile.height, rename.height);
    }
    if (dashboard) {
      await page.getByRole("button", { name: "New profile" }).click();
      await page
        .locator("casper-panel dialog ha-input input")
        .fill("Unsaved test profile");
      await page.getByRole("button", { name: "Apply", exact: true }).click();
      await page.getByRole("button", { name: "Discard and reload" }).waitFor();
      await page
        .locator(".dashboard")
        .getByText("The preview shows the last saved plan.")
        .first()
        .waitFor();
      await page.getByRole("button", { name: "Open preview" }).click();
      assert.equal(
        await page
          .getByRole("tab", { name: "Preview" })
          .getAttribute("aria-selected"),
        "true",
      );
      await page
        .getByRole("tabpanel", { name: "Preview" })
        .getByText("The preview shows the last saved plan.")
        .waitFor();
      const previewPanel = page.getByRole("tabpanel", { name: "Preview" });
      const weekCount = await previewPanel
        .locator(".preview-table tbody tr")
        .count();
      assert.ok(weekCount > 0);
      if (process.env.CASPER_PREVIEW_SCREENSHOTS) {
        await previewPanel.screenshot({
          path: join(
            process.env.CASPER_PREVIEW_SCREENSHOTS,
            mobile ? "preview-mobile.png" : "preview-desktop.png",
          ),
        });
      }
      await previewPanel.locator(".preview-info").first().click();
      const details = page.getByRole("dialog", { name: "Preview details" });
      await details.getByText("control paused", { exact: true }).waitFor();
      await details
        .getByText("no matching activation period", { exact: true })
        .waitFor();
      if (process.env.CASPER_PREVIEW_SCREENSHOTS && !mobile) {
        await page.screenshot({
          path: join(
            process.env.CASPER_PREVIEW_SCREENSHOTS,
            "preview-details.png",
          ),
        });
      }
      await details.getByRole("button", { name: "Close" }).click();
      await previewPanel.locator("ha-selector").getByRole("button").click();
      await page.getByText("Next 30 days", { exact: true }).click();
      await previewPanel.getByRole("status").waitFor({ state: "hidden" });
      assert.equal(await previewPanel.getByRole("alert").count(), 0);
      assert.ok(
        (await previewPanel.locator(".preview-table tbody tr").count()) >
          weekCount,
      );
      await planningTab.click();
      await page.getByRole("button", { name: "Discard and reload" }).waitFor();
      await page.getByRole("button", { name: "Discard and reload" }).click();
      await page
        .getByRole("button", { name: "Discard and reload" })
        .waitFor({ state: "hidden" });
    }
    if (history) {
      await page.getByRole("tab", { name: "History" }).click();
      await page.getByText("Start · turn on", { exact: false }).waitFor();
      assert.equal(await dashboardSummary.isVisible(), true);
      assert.equal(await page.locator(".log-history ha-selector").count(), 1);
      assert.equal(
        await page
          .locator(".log-history ha-button")
          .filter({ hasText: "Refresh" })
          .count(),
        1,
      );
    }
    await page.locator("casper-panel").evaluate((panel) => {
      const header = panel.shadowRoot?.querySelector("header");
      if (!header) throw new Error("CASPER header not found");
      header.style.position = "static";
    });
    if (!dashboard && !history) {
      const calendar = section.locator(".calendar-scroll");
      await calendar.waitFor();
      await calendar.evaluate((element) => {
        element.scrollTop = 260;
      });
      if (mobile) await section.locator(".calendar-touch-toggle").tap();
    }
    await page.evaluate(() => document.fonts.ready);
    if (await section.locator(".notice.error").count())
      throw new Error(
        "CASPER reported an error while rendering the screenshot",
      );
    await (
      history
        ? page.locator("casper-panel .log-history")
        : dashboard
          ? page.locator("casper-panel .dashboard")
          : section
    ).screenshot({
      path: output,
      animations: "disabled",
      caret: "hide",
    });
  } finally {
    await context.close();
  }
}

const temp = await mkdtemp(join(tmpdir(), "casper-screenshots-"));
let createdNetwork = false;
let createdProxyNetwork = false;
let createdHomeAssistant = false;
let createdProxy = false;
let browser;
let failure;
const cleanupErrors = [];
try {
  await writeFile(join(temp, "configuration.yaml"), configuration);
  docker("network", "create", "--internal", network);
  createdNetwork = true;
  docker("network", "create", proxyNetwork);
  createdProxyNetwork = true;
  docker(
    "run",
    "-d",
    "--rm",
    "--name",
    homeAssistant,
    "--network",
    network,
    "-v",
    `${temp}:/config`,
    "-v",
    `${join(root, "custom_components/casper_presence")}:/config/custom_components/casper_presence:ro`,
    image,
  );
  createdHomeAssistant = true;
  docker(
    "run",
    "-d",
    "--rm",
    "--name",
    proxy,
    "--network",
    proxyNetwork,
    "-p",
    "127.0.0.1::8123",
    "--cap-drop",
    "ALL",
    "--security-opt",
    "no-new-privileges",
    "--entrypoint",
    "socat",
    image,
    "TCP-LISTEN:8123,bind=0.0.0.0,reuseaddr,fork",
    `TCP:${homeAssistant}:8123`,
  );
  createdProxy = true;
  docker("network", "connect", network, proxy);
  const mapping = docker("port", proxy, "8123/tcp");
  const match = /^127\.0\.0\.1:(\d+)$/.exec(mapping);
  if (!match) throw new Error(`Unexpected Docker port mapping: ${mapping}`);
  const base = `http://127.0.0.1:${match[1]}`;
  console.log("Starting isolated Home Assistant...");
  await waitForHomeAssistant(base);
  const auth = await setupHomeAssistant(base);
  await seedPlan(base, auth.tokens.access_token);
  console.log("Waiting for Home Assistant to finish starting...");
  await waitForRunning(base, auth.tokens.access_token);
  await post(
    base,
    "/api/events/logbook_entry",
    {
      name: "C.A.S.P.E.R.",
      message: "ran the scheduled start action (light.turn_on)",
      entity_id: "light.demo_living_room",
    },
    auth.tokens.access_token,
  );
  browser = await chromium.launch();
  const desktop = join(temp, "casper-overview.png");
  const mobile = join(temp, "casper-mobile-calendar.png");
  const dashboard = join(temp, "casper-dashboard.png");
  const history = join(temp, "casper-history.png");
  if (process.env.CASPER_PREVIEW_SCREENSHOTS)
    await mkdir(process.env.CASPER_PREVIEW_SCREENSHOTS, { recursive: true });
  await capture(browser, base, auth, desktop, false);
  await capture(browser, base, auth, mobile, true);
  await capture(browser, base, auth, dashboard, false, true);
  if (process.env.CASPER_PREVIEW_SCREENSHOTS) {
    await capture(
      browser,
      base,
      auth,
      join(temp, "preview-capture.png"),
      true,
      true,
    );
  }
  await capture(browser, base, auth, history, false, false, true);
  const destination = join(root, "docs", "images");
  await mkdir(destination, { recursive: true });
  await copyFile(desktop, join(destination, "casper-overview.png"));
  await copyFile(mobile, join(destination, "casper-mobile-calendar.png"));
  await copyFile(dashboard, join(destination, "casper-dashboard.png"));
  await copyFile(history, join(destination, "casper-history.png"));
  console.log(
    "Screenshots generated in docs/images. Review them before committing.",
  );
} catch (error) {
  failure = error;
} finally {
  try {
    await browser?.close();
  } catch (error) {
    cleanupErrors.push(error);
  }
  if (createdProxy) {
    try {
      docker("stop", proxy);
    } catch (error) {
      cleanupErrors.push(error);
    }
  }
  if (createdHomeAssistant) {
    try {
      docker("stop", homeAssistant);
      createdHomeAssistant = false;
    } catch (error) {
      cleanupErrors.push(error);
    }
  }
  if (createdNetwork) {
    try {
      docker("network", "rm", network);
    } catch (error) {
      cleanupErrors.push(error);
    }
  }
  if (createdProxyNetwork) {
    try {
      docker("network", "rm", proxyNetwork);
    } catch (error) {
      cleanupErrors.push(error);
    }
  }
  if (!createdHomeAssistant) {
    try {
      await rm(temp, { recursive: true });
    } catch (error) {
      cleanupErrors.push(error);
    }
  } else {
    cleanupErrors.push(
      new Error(`Home Assistant configuration retained at ${temp}`),
    );
  }
}
if (cleanupErrors.length)
  throw new AggregateError(
    failure ? [failure, ...cleanupErrors] : cleanupErrors,
    "Failed to clean up screenshot environment",
  );
if (failure) throw failure;
