import { strict as assert } from "node:assert";
import { test } from "node:test";
import { mergeHistoryEntries } from "../../frontend/helpers/history-merge.ts";
import { MAX_DURATION } from "../../frontend/helpers/time.ts";
import type { Entry } from "../../frontend/types.ts";

const existing: Entry = {
  id: "original",
  entity_id: "light.example",
  day: 0,
  start: 600,
  duration: 60,
  jitter: 5,
  probability: 50,
  enabled: false,
  mode: "script",
  end_action: "none",
  script: "script.example",
  media_id: "",
  media_type: "",
};

test("duplicate and overlapping history keeps existing settings and expands the interval", () => {
  const proposal = {
    ...existing,
    id: "new",
    start: 630,
    duration: 90,
    enabled: true,
    mode: "power" as const,
  };
  const other = { ...existing, id: "other", entity_id: "light.other" };
  const result = mergeHistoryEntries(
    [existing, other],
    [proposal, { ...proposal, id: "duplicate" }],
  );
  assert.deepEqual(result, [{ ...existing, duration: 120 }, other]);
  assert.equal(existing.duration, 60);
});

test("history joins transitive overlaps and handles week boundaries", () => {
  const sunday = { ...existing, day: 6, start: 1380, duration: 90 };
  const monday = { ...existing, id: "second", day: 0, start: 90, duration: 60 };
  const proposal = { ...existing, id: "new", day: 0, start: 20, duration: 80 };
  const [merged] = mergeHistoryEntries([sunday, monday], [proposal]);
  assert.deepEqual(merged, { ...sunday, duration: 210 });
});

test("unrelated and touching entries remain separate", () => {
  const next = { ...existing, id: "next", start: 660 };
  assert.deepEqual(mergeHistoryEntries([existing], [next]), [existing, next]);
});

test("a previous weekly occurrence can already cover a suggestion", () => {
  const long = { ...existing, duration: MAX_DURATION };
  const covered = { ...existing, id: "new", start: 590, duration: 20 };
  assert.deepEqual(mergeHistoryEntries([long], [covered]), [long]);
});

test("merged intervals cannot exceed the supported duration", () => {
  const long = { ...existing, duration: MAX_DURATION };
  const extension = {
    ...existing,
    id: "new",
    start: 590,
    duration: MAX_DURATION,
  };
  assert.throws(() => mergeHistoryEntries([long], [extension]), RangeError);
});
