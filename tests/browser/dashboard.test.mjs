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
