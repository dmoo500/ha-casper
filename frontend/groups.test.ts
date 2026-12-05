import { strict as assert } from "node:assert";
import { test } from "node:test";
import { groupEntries, groupProposals } from "./groups.ts";
import type { Entry, Proposal } from "./types.ts";

const entry: Entry = {
  id: "first",
  entity_id: "light.example",
  day: 2,
  start: 600,
  duration: 60,
  jitter: 0,
  probability: 100,
  enabled: true,
  mode: "power",
  end_action: "off",
  script: "",
  media_id: "",
  media_type: "",
};

test("overview includes all entities and orders their entries without changing the plan", () => {
  const entries = [
    entry,
    { ...entry, id: "second", entity_id: "switch.missing", enabled: false },
    { ...entry, id: "third", day: 0, start: 720 },
    { ...entry, id: "fourth", day: 0, start: 360 },
  ];
  const groups = groupEntries(entries, (id) =>
    id === "light.example" ? "Lamp" : id,
  );
  assert.deepEqual(
    groups.map((group) => group.id),
    ["light.example", "switch.missing"],
  );
  assert.deepEqual(
    groups[0]?.entries.map((item) => item.id),
    ["fourth", "third", "first"],
  );
  assert.equal(groups[1]?.entries[0]?.enabled, false);
  assert.deepEqual(
    entries.map((item) => item.id),
    ["first", "second", "third", "fourth"],
  );
  assert.deepEqual(
    groupEntries([], (id) => id),
    [],
  );
});

test("history suggestions are grouped by weekday and sorted by start time", () => {
  const proposal: Proposal = { ...entry, observed_days: 1, total_days: 2 };
  const groups = groupProposals(
    [
      proposal,
      { ...proposal, id: "late", day: 0, start: 1200 },
      { ...proposal, id: "early", day: 0, start: 360 },
    ],
    ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  );
  assert.deepEqual(
    groups.map((group) => group.label),
    ["Mo", "Mi"],
  );
  assert.deepEqual(
    groups[0]?.items.map((item) => item.id),
    ["early", "late"],
  );
  assert.equal(groups[1]?.items[0]?.total_days, 2);
  assert.deepEqual(groupProposals([], ["Mo"]), []);
});
