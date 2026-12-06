import { strict as assert } from "node:assert";
import { test } from "node:test";
import { calendarGroups } from "../../frontend/helpers/calendar-groups.ts";
import type { Entry, HomeAssistant } from "../../frontend/types.ts";

const base: Entry = {
  id: "one",
  entity_id: "light.one",
  day: 0,
  start: 0,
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
const entries = [
  base,
  { ...base, id: "two", entity_id: "light.two" },
  { ...base, id: "three", entity_id: "switch.missing" },
];
const hass: HomeAssistant = {
  states: {},
  entities: {
    "light.one": { device_id: "child", labels: ["entity"] },
    "light.two": { device_id: "child", area_id: "office" },
  },
  devices: {
    child: { parent_device_id: "parent", labels: ["device"] },
    parent: { area_id: "kitchen", labels: ["device"] },
  },
  areas: {
    kitchen: { name: "Kitchen", labels: ["area"] },
    office: { name: "Office" },
  },
  language: "en",
  config: { time_zone: "UTC" },
  callWS: async () => {
    throw new Error("not used");
  },
};

test("area groups use entity area before device and inherited area", () => {
  const groups = calendarGroups(entries, hass, "area", [], "Unassigned");
  assert.deepEqual(
    groups.map((group) => [group.name, group.entries.map((entry) => entry.id)]),
    [
      ["Kitchen", ["one"]],
      ["Office", ["two"]],
      ["Unassigned", ["three"]],
    ],
  );
});

test("label groups include entity, device and area labels without duplicates", () => {
  const groups = calendarGroups(
    entries,
    hass,
    "label",
    [
      { label_id: "entity", name: "Entity" },
      { label_id: "device", name: "Device" },
      { label_id: "area", name: "Area" },
    ],
    "Unassigned",
  );
  assert.deepEqual(
    groups.map((group) => [group.name, group.entries.map((entry) => entry.id)]),
    [
      ["Area", ["one"]],
      ["Device", ["one", "two"]],
      ["Entity", ["one"]],
      ["Unassigned", ["three"]],
    ],
  );
  assert.deepEqual(
    calendarGroups(entries, hass, "all", [], "")[0]?.entries,
    entries,
  );
});
