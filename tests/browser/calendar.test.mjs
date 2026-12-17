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
  url = `http://127.0.0.1:${server.httpServer.address().port}/tests/browser/calendar.html`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.close();
});

async function state(page) {
  return page.evaluate(() => {
    const root = document.querySelector("#app").shadowRoot;
    const calendar = root.querySelector(".calendar-scroll");
    const button = root.querySelector(".calendar-touch-toggle");
    return {
      top: calendar.scrollTop,
      left: calendar.scrollLeft,
      pageTop: window.scrollY,
      pressed: button.getAttribute("aria-pressed"),
      touchAction: getComputedStyle(root.querySelector(".event-move"))
        .touchAction,
      ...window.calendarFixture.result,
    };
  });
}

async function touchDrag(cdp, element, deltaY) {
  const rect = await element.boundingBox();
  const x = rect.x + rect.width / 2;
  const y = rect.y + rect.height / 2;
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x, y: y + deltaY }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
}

test("locked touch scrolls over entries and handles, including into the page", async () => {
  const context = await browser.newContext({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  try {
    const page = await context.newPage();
    await page.goto(url);
    await page.locator(".event-move").waitFor();
    const cdp = await context.newCDPSession(page);
    let rect = await page.locator(".event-resize").first().boundingBox();
    await cdp.send("Input.synthesizeScrollGesture", {
      x: rect.x + 30,
      y: rect.y + 5,
      yDistance: -120,
      gestureSourceType: "touch",
      speed: 600,
    });
    await page.waitForTimeout(500);
    const vertical = await state(page);
    assert.ok(vertical.top > 300);
    assert.equal(vertical.updates.length, 0);

    await page.goto(url);
    await page.locator(".event-move").waitFor();
    await page.evaluate(() => {
      document
        .querySelector("#app")
        .shadowRoot.querySelector(".calendar-scroll").scrollTop = 300;
    });
    rect = await page.locator(".event-move").boundingBox();
    await cdp.send("Input.synthesizeScrollGesture", {
      x: rect.x + 30,
      y: rect.y + 30,
      xDistance: -180,
      gestureSourceType: "touch",
      speed: 600,
    });
    await page.waitForTimeout(500);
    assert.ok((await state(page)).left > 0);

    await page.goto(url);
    await page.locator(".event-move").waitFor();
    await page.evaluate(() => {
      window.calendarFixture.entry.value.start = 1200;
      const calendar = document
        .querySelector("#app")
        .shadowRoot.querySelector(".calendar-scroll");
      calendar.scrollLeft = 0;
      calendar.scrollTop = calendar.scrollHeight;
    });
    await page.waitForTimeout(50);
    rect = await page.locator(".event-move").boundingBox();
    await cdp.send("Input.synthesizeScrollGesture", {
      x: rect.x + 30,
      y: rect.y + 20,
      yDistance: -180,
      gestureSourceType: "touch",
      speed: 600,
    });
    await page.waitForTimeout(500);
    const scrolled = await state(page);
    assert.ok(scrolled.pageTop > 0);
    assert.equal(scrolled.edits, 0);
    assert.equal(scrolled.updates.length, 0);
  } finally {
    await context.close();
  }
});

test("calendar entries expose their configured probability", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(url);
    await page.evaluate(() => {
      window.calendarFixture.entry.value.probability = 75;
    });
    const entry = page.locator(".event-move").first();
    assert.match(await entry.innerText(), /75%/);
    assert.match(await entry.getAttribute("aria-label"), /Probability: 75%/);
  } finally {
    await page.close();
  }
});

test("touch editing is explicit, reversible and supports tap, move and resize", async () => {
  const context = await browser.newContext({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  try {
    const page = await context.newPage();
    await page.goto(url);
    await page.locator(".event-move").tap();
    assert.equal((await state(page)).edits, 1);
    await page.locator(".calendar-touch-toggle").tap();
    const enabled = await state(page);
    assert.equal(enabled.pressed, "true");
    assert.equal(enabled.touchAction, "none");
    const cdp = await context.newCDPSession(page);
    await touchDrag(cdp, page.locator(".event-move"), 44);
    assert.equal((await state(page)).updates[0].start, 660);
    await touchDrag(cdp, page.locator(".event-resize").last(), 44);
    assert.equal((await state(page)).updates[1].duration, 180);
    await page.locator(".calendar-touch-toggle").tap();
    const disabled = await state(page);
    assert.equal(disabled.pressed, "false");
    assert.equal(disabled.touchAction, "auto");
  } finally {
    await context.close();
  }
});

test("desktop retains mouse dragging and hides the touch toggle", async () => {
  const context = await browser.newContext({
    viewport: { width: 1200, height: 900 },
  });
  try {
    const page = await context.newPage();
    await page.goto(url);
    const event = page.locator(".event-move");
    const rect = await event.boundingBox();
    assert.equal(
      await page.locator(".calendar-touch-toggle").isVisible(),
      false,
    );
    await page.mouse.move(rect.x + 30, rect.y + 30);
    await page.mouse.down();
    await page.mouse.move(rect.x + 30, rect.y + 74, { steps: 5 });
    await page.mouse.up();
    assert.equal((await state(page)).updates[0].start, 660);
    await event.focus();
    await page.keyboard.press("Enter");
    assert.equal((await state(page)).edits, 1);
  } finally {
    await context.close();
  }
});
