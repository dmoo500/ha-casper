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
  url = `http://127.0.0.1:${server.httpServer.address().port}/tests/browser/history.html`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.close();
});

test("history loads CASPER entries only and makes old missing details explicit", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(url);
    assert.equal(
      await page.evaluate(() => window.historyFixture.requests.length),
      0,
    );
    await page.evaluate(() => {
      window.historyFixture.active.value = true;
    });
    await page.getByText("light.test", { exact: true }).waitFor();
    const list = await page.locator(".log-history ul").innerText();
    assert.match(list, /Start · turn on/);
    assert.match(list, /End · Action details unavailable/);
    assert.equal(await page.getByRole("img", { name: "completed" }).count(), 1);
    assert.equal(await page.getByRole("img", { name: "failed" }).count(), 1);
    assert.doesNotMatch(list, /unrelated/);
    await page
      .locator("ha-selector")
      .evaluate((element) =>
        element.dispatchEvent(
          new CustomEvent("value-changed", { detail: { value: "30" } }),
        ),
      );
    await page.waitForFunction(
      () => window.historyFixture.requests.length === 2,
    );
    const request = await page.evaluate(
      () => window.historyFixture.requests[1],
    );
    assert.equal(request.type, "logbook/get_events");
    const ageDays = (Date.now() - Date.parse(request.start_time)) / 86400000;
    assert.ok(ageDays >= 29.99 && ageDays <= 30.01);
    await page.evaluate(() => {
      window.historyFixture.fail.value = true;
    });
    await page.locator("ha-button").filter({ hasText: "Refresh" }).click();
    await page.getByRole("alert").waitFor();
    assert.match(
      await page.getByRole("alert").innerText(),
      /logbook unavailable/,
    );
    assert.equal(await page.locator(".log-history ul").count(), 0);
  } finally {
    await page.close();
  }
});
