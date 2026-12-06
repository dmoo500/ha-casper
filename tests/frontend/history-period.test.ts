import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  historyPeriod,
  maxHistoryDays,
} from "../../frontend/helpers/history-period.ts";

test("history presets send the requested calendar-aware periods", () => {
  for (const [selection, expected] of [
    ["week", { amount: 1, unit: "weeks" }],
    ["two_weeks", { amount: 2, unit: "weeks" }],
    ["month", { amount: 1, unit: "months" }],
    ["three_months", { amount: 3, unit: "months" }],
    ["six_months", { amount: 6, unit: "months" }],
    ["year", { amount: 12, unit: "months" }],
  ] as const)
    assert.deepEqual(historyPeriod(selection, 0, "days", 730), expected);
});

test("custom history periods reject invalid values and lengths beyond two years", () => {
  assert.deepEqual(historyPeriod("custom", 24, "months", 730), {
    amount: 24,
    unit: "months",
  });
  assert.deepEqual(historyPeriod("custom", 104, "weeks", 730), {
    amount: 104,
    unit: "weeks",
  });
  assert.equal(historyPeriod("custom", 25, "months", 730), null);
  assert.equal(historyPeriod("custom", 105, "weeks", 730), null);
  assert.equal(historyPeriod("custom", 731, "days", 730), null);
  assert.deepEqual(historyPeriod("custom", 731, "days", 731), {
    amount: 731,
    unit: "days",
  });
  assert.equal(historyPeriod("custom", 732, "days", 731), null);
  assert.equal(historyPeriod("custom", 0, "days", 730), null);
  assert.equal(historyPeriod("custom", 1.5, "days", 730), null);
  assert.equal(historyPeriod("custom", "", "days", 730), null);
});

test("day limit uses Home Assistant's local date and calendar leap years", () => {
  const now = new Date("2024-02-28T23:30:00Z");
  assert.equal(maxHistoryDays("America/Los_Angeles", now), 730);
  assert.equal(maxHistoryDays("Europe/Zurich", now), 731);
  assert.equal(
    maxHistoryDays("Europe/Zurich", new Date("2023-03-01T12:00:00Z")),
    730,
  );
  assert.equal(maxHistoryDays("Not/AZone", now), 730);
});
