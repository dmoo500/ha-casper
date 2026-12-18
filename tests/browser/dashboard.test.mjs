import { strict as assert } from "node:assert";
import { after, before, test } from "node:test";
import { chromium } from "playwright";
import { createServer } from "vite";

let server;
let browser;
let url;

before(async () => {
  server = await createServer({
    server: { host: "127.0.0.1", port: 0 },
    logLevel: "error",
  });
  await server.listen();
  url = `http://127.0.0.1:${server.httpServer.address().port}/tests/browser/dashboard.html`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.close();
});

test("dashboard reflects live status, preview and unsaved changes", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(url);
    assert.match(
      await page.locator(".dashboard-hero-status").innerText(),
      /Control: active/,
    );
    assert.match(
      await page.locator(".dashboard-preview").innerText(),
      /1 selected/,
    );
    assert.match(
      await page.locator(".dashboard-preview").innerText(),
      /Skipped: 1/,
    );
    await page.evaluate(() => {
      window.dashboardFixture.plan.enabled = false;
      window.dashboardFixture.plan.schedule_enabled = false;
      window.dashboardFixture.plan.preview = [];
      window.dashboardFixture.dirty.value = true;
    });
    await page.getByText("No scheduled entries.").waitFor();
    assert.match(
      await page.locator(".dashboard-hero-status").innerText(),
      /Control: inactive/,
    );
    assert.match(
      await page.locator(".dashboard-schedule").innerText(),
      /Paused/,
    );
    assert.match(
      await page.locator(".dashboard-preview").innerText(),
      /last saved plan/,
    );
    assert.match(
      await page.locator(".dashboard-preview").innerText(),
      /execution is not guaranteed/,
    );
    await page.evaluate(() => {
      window.dashboardFixture.i18n.global.locale.value = "de";
    });
    await page.getByText("Pausiert", { exact: true }).waitFor();
    assert.match(
      await page.locator(".dashboard-hero-status").innerText(),
      /Steuerung: inaktiv/,
    );
    assert.match(
      await page.locator(".dashboard-preview").innerText(),
      /zuletzt gespeicherten Plan/,
    );
  } finally {
    await page.close();
  }
});

test("dashboard stays within a narrow dark-theme viewport", async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  try {
    await page.goto(url);
    await page.evaluate(() => {
      document.body.style.setProperty("--card-background-color", "#1c1c1c");
      document.body.style.setProperty("--primary-text-color", "#fff");
      document.body.style.setProperty("--secondary-text-color", "#ddd");
    });

    const sizes = await page.locator(".dashboard").evaluate((element) => ({
      width: element.clientWidth,
      scrollWidth: element.scrollWidth,
      columns: getComputedStyle(
        element.querySelector(".dashboard-cards"),
      ).gridTemplateColumns.split(" ").length,
    }));
    assert.equal(sizes.scrollWidth, sizes.width);
    assert.equal(sizes.columns, 1);
  } finally {
    await page.close();
  }
});

test("preview switches between saved week and 30-day server data and reports errors", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${url}?preview`);
    await page.getByText("light.example", { exact: false }).first().waitFor();
    const selectPeriod = async (value) =>
      page
        .locator("ha-selector")
        .evaluate(
          (element, selected) =>
            element.dispatchEvent(
              new CustomEvent("value-changed", { detail: { value: selected } }),
            ),
          value,
        );
    await selectPeriod("30");
    await page.getByText("light.month", { exact: false }).waitFor();
    assert.deepEqual(
      await page.evaluate(() => window.dashboardFixture.requests[0]),
      { type: "casper_presence/get", preview_days: 30 },
    );
    await selectPeriod("7");
    await page.getByText("light.example", { exact: false }).first().waitFor();
    await page.evaluate(() => {
      window.dashboardFixture.previewFail.value = true;
    });
    await selectPeriod("30");
    assert.match(
      await page.getByRole("alert").innerText(),
      /preview unavailable/,
    );
    assert.equal(await page.locator(".preview").count(), 0);
    await page.evaluate(() => {
      window.dashboardFixture.previewFail.value = false;
    });
    await page.locator("ha-button").filter({ hasText: "Retry" }).click();
    await page.getByText("light.month", { exact: false }).waitFor();
  } finally {
    await page.close();
  }
});

test("preview presents status icons and accessible details for all skip reasons", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${url}?preview`);
    await page.evaluate(() => {
      const fixture = window.dashboardFixture;
      const base = fixture.plan.preview[0];
      fixture.plan.preview = [
        { ...base, end: "2026-01-02T01:00:00Z" },
        {
          ...base,
          entry_id: "skipped",
          entity_id: "light.skipped",
          selected: false,
          skip_reasons: ["schedule_paused", "no_activation_period", "random"],
        },
      ];
    });
    const table = page.getByRole("table", { name: "Preview" });
    assert.deepEqual(await table.getByRole("columnheader").allTextContents(), [
      "Device",
      "Start",
      "End",
      "Status",
    ]);
    const rows = table.locator("tbody tr");
    assert.equal(await rows.count(), 2);
    assert.equal(
      await rows.nth(0).locator("time").nth(1).getAttribute("datetime"),
      "2026-01-02T01:00:00Z",
    );
    assert.match(
      await rows.nth(0).locator("time").nth(1).innerText(),
      /Jan 2, 2026/,
    );
    assert.equal(
      await rows.nth(0).getByRole("img", { name: "selected" }).count(),
      1,
    );
    const skipped = rows.nth(1);
    for (const reason of [
      "control paused",
      "no matching activation period",
      "not selected randomly",
    ]) {
      assert.equal(await skipped.getByRole("img", { name: reason }).count(), 1);
      assert.equal(await skipped.getByText(reason, { exact: true }).count(), 0);
    }
    const info = skipped.getByRole("button", {
      name: "Preview details for light.skipped",
    });
    await info.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Preview details" });
    await dialog.waitFor();
    assert.match(await dialog.innerText(), /light\.skipped: skipped this time/);
    for (const reason of [
      "control paused",
      "no matching activation period",
      "not selected randomly",
    ]) {
      assert.equal(await dialog.getByText(reason, { exact: true }).count(), 1);
    }
    await page.keyboard.press("Escape");
    assert.equal(await dialog.count(), 0);
    assert.equal(
      await info.evaluate((element) => element.matches(":focus")),
      true,
    );
    await info.click();
    await page.locator("dialog ha-button").click();
    assert.equal(await dialog.count(), 0);
    await page.evaluate(() => {
      window.dashboardFixture.i18n.global.locale.value = "de";
    });
    await page
      .locator(".preview-table tbody tr")
      .nth(1)
      .getByRole("button", { name: "Vorschau-Details für light.skipped" })
      .click();
    const germanDialog = page.getByRole("dialog", {
      name: "Vorschau-Details",
    });
    assert.equal(
      await germanDialog
        .getByText("kein passender Aktivierungszeitraum")
        .count(),
      1,
    );
  } finally {
    await page.close();
  }
});

test("preview and its details fit a narrow viewport in light and dark themes", async () => {
  const page = await browser.newPage({
    viewport: { width: 320, height: 800 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    await page.goto(`${url}?preview`);
    for (const background of ["#fff", "#1c1c1c"]) {
      await page.evaluate((color) => {
        document.body.style.setProperty("--card-background-color", color);
        document.body.style.setProperty(
          "--primary-text-color",
          color === "#fff" ? "#111" : "#fff",
        );
      }, background);
      const table = page.locator(".preview");
      const size = await table.evaluate((element) => ({
        width: element.clientWidth,
        scrollWidth: element.scrollWidth,
      }));
      assert.equal(size.scrollWidth, size.width);
      const contrast = await page.locator("section").evaluate((section) => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const context = canvas.getContext("2d");
        const luminance = (color) => {
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);
          const channels = [...context.getImageData(0, 0, 1, 1).data]
            .slice(0, 3)
            .map((channel) => {
              const value = channel / 255;
              return value <= 0.04045
                ? value / 12.92
                : ((value + 0.055) / 1.055) ** 2.4;
            });
          return (
            0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
          );
        };
        const bg = luminance(getComputedStyle(section).backgroundColor);
        return [
          ".preview-status-heading.is-selected svg",
          ".preview-reason svg",
          ".preview-info svg",
        ].map((selector) => {
          const fg = luminance(
            getComputedStyle(section.querySelector(selector)).color,
          );
          return (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
        });
      });
      assert.ok(
        contrast.every((ratio) => ratio >= 3),
        `${background}: ${contrast}`,
      );
      await page
        .getByRole("button", { name: "Preview details for light.example" })
        .tap();
      const dialog = page.getByRole("dialog", { name: "Preview details" });
      await dialog.waitFor();
      const bounds = await dialog.boundingBox();
      assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= 320);
      assert.equal(await dialog.getByText("not selected randomly").count(), 1);
      await page.locator("dialog ha-button").tap();
    }
  } finally {
    await page.close();
  }
});
