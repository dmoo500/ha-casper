import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  MAX_DURATION,
  calendarSegments,
  calendarWeekSpans,
  formatTime,
  moveEntry,
  parseTime,
  resizeEntry,
} from "./time.ts";
import type { Entry } from "./types.ts";

const item: Entry = {
  id: "example",
  entity_id: "light.example",
  day: 0,
  start: 330,
  duration: 10,
  jitter: 0,
  probability: 100,
  enabled: true,
  mode: "power",
  end_action: "off",
  script: "",
  media_id: "",
  media_type: "",
};

test("time inputs validate and midnight formatting wraps", () => {
  assert.equal(parseTime("05:30"), 330);
  assert.equal(parseTime("24:00"), null);
  assert.equal(parseTime("5:30"), null);
  assert.equal(formatTime(1455), "00:15");
});

test("dragging and resizing snap and respect limits", () => {
  assert.equal(moveEntry(item, 4, 334).start, 335);
  assert.equal(moveEntry(item, 0, -50).start, 0);
  assert.equal(moveEntry(item, 0, 1440).start, 1439);
  assert.equal(resizeEntry(item, -100).duration, 1);
  assert.equal(resizeEntry(item, 2000).duration, 2010);
  assert.equal(resizeEntry(item, MAX_DURATION + 1).duration, MAX_DURATION);
});

test("multiweek entry renders through its final day", () => {
  const entry = { ...item, day: 6, start: 1380, duration: 28 * 1440 };
  const initial = calendarSegments([entry], 14);
  assert.equal(initial.length, 14);
  assert.equal(initial[13]?.[0]?.last, false);
  const days = calendarSegments([entry], 35);
  assert.equal(days[6]?.[0]?.first, true);
  assert.equal(days[6]?.[0]?.duration, 60);
  assert.equal(days[34]?.[0]?.last, true);
  assert.equal(days[34]?.[0]?.duration, 1380);
});

test("calendar headers span complete and partially visible weeks", () => {
  assert.deepEqual(calendarWeekSpans(14), [7, 7]);
  assert.deepEqual(calendarWeekSpans(15), [7, 7, 1]);
  assert.deepEqual(calendarWeekSpans(21), [7, 7, 7]);
});
