import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  MAX_DURATION,
  calendarSegments,
  calendarWeekSpans,
  currentCalendarTime,
  durationFields,
  durationMinutes,
  formatTime,
  layoutCalendarSegments,
  moveEntry,
  parseTime,
  resizeEntry,
  resizeEntryStart,
} from "../../frontend/helpers/time.ts";
import type { Entry } from "../../frontend/types.ts";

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
  assert.equal(parseTime("05:30:00"), 330);
  assert.equal(parseTime("05:30:30"), null);
  assert.equal(parseTime("24:00"), null);
  assert.equal(parseTime("5:30"), null);
  assert.equal(formatTime(1455), "00:15");
});

test("HA duration fields preserve minutes and enforce supported limits", () => {
  for (const minutes of [1, 60, 1501, MAX_DURATION]) {
    assert.equal(durationMinutes(durationFields(minutes)), minutes);
  }
  assert.equal(durationMinutes({ days: 0, hours: 2, minutes: 5 }), 125);
  assert.equal(durationMinutes({ days: 0, hours: 0, minutes: 0 }), null);
  assert.equal(durationMinutes({ days: 365, hours: 0, minutes: 0 }), null);
  assert.equal(durationMinutes({ days: -1, hours: 1 }), null);
  assert.equal(durationMinutes({ hours: "1" }), null);
  assert.equal(durationMinutes({ minutes: 1, seconds: 1 }), null);
});

test("calendar clock uses the Home Assistant time zone and weekday", () => {
  const now = new Date("2026-12-06T23:30:00Z");
  assert.deepEqual(currentCalendarTime(now, "Europe/Zurich"), {
    day: 0,
    minute: 30,
  });
  assert.deepEqual(currentCalendarTime(now, "America/New_York"), {
    day: 6,
    minute: 1110,
  });
  assert.throws(() => currentCalendarTime(now, "Invalid/Zone"), RangeError);
});

test("dragging and resizing snap and respect limits", () => {
  assert.equal(moveEntry(item, 4, 334).start, 335);
  assert.equal(moveEntry(item, 0, -50).start, 0);
  assert.equal(moveEntry(item, 0, 1440).start, 1439);
  assert.equal(resizeEntry(item, -100).duration, 1);
  assert.equal(resizeEntry(item, 2000).duration, 2010);
  assert.equal(resizeEntry(item, MAX_DURATION + 1).duration, MAX_DURATION);
});

test("resizing the start preserves the end across day and week boundaries", () => {
  const entry = { ...item, day: 0, start: 5, duration: 60 };
  assert.deepEqual(
    (({ day, start, duration }) => ({ day, start, duration }))(
      resizeEntryStart(entry, -10),
    ),
    { day: 6, start: 1435, duration: 70 },
  );
  assert.equal(resizeEntryStart(entry, 500).duration, 1);
  assert.equal(resizeEntryStart(entry, -MAX_DURATION).duration, MAX_DURATION);
  const nextDay = resizeEntryStart({ ...entry, start: 1430 }, 15);
  assert.equal(nextDay.day, 1);
  assert.equal(nextDay.start, 5);
  assert.equal(nextDay.duration, 45);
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

test("overlapping and visually short entries occupy separate lanes", () => {
  const entries = [
    { ...item, id: "a", start: 60, duration: 60 },
    { ...item, id: "b", start: 90, duration: 60 },
    { ...item, id: "c", start: 130, duration: 1 },
    { ...item, id: "d", start: 140, duration: 1 },
    { ...item, id: "e", start: 200, duration: 10 },
  ];
  const day = calendarSegments(entries, 7)[0]!;
  const positioned = layoutCalendarSegments(day);
  assert.deepEqual(
    positioned.map(({ entry, lane, lanes }) => [entry.id, lane, lanes]),
    [
      ["a", 0, 3],
      ["b", 1, 3],
      ["c", 0, 3],
      ["d", 2, 3],
      ["e", 0, 1],
    ],
  );
  assert.deepEqual(layoutCalendarSegments([]), []);
  const short = calendarSegments(
    [
      { ...item, id: "first", start: 60, duration: 1 },
      { ...item, id: "second", start: 100, duration: 1 },
    ],
    7,
  )[0]!;
  assert.deepEqual(
    layoutCalendarSegments(short, 50).map(({ lane, lanes }) => [lane, lanes]),
    [
      [0, 2],
      [1, 2],
    ],
  );
});
