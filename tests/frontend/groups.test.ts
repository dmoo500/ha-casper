import { strict as assert } from "node:assert";
import { test } from "node:test";
import { groupProposals } from "../../frontend/helpers/groups.ts";
import type { Entry, Proposal } from "../../frontend/types.ts";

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
