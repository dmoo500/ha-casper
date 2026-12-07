import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  entityAppearance,
  entityLabels,
} from "../../frontend/helpers/calendar-appearance.ts";
import type { HomeAssistant } from "../../frontend/types.ts";

const hass: HomeAssistant = {
  states: {
    "light.test": {
      entity_id: "light.test",
      state: "on",
      attributes: {
        friendly_name: "Test light",
        icon: "mdi:lamp",
        rgb_color: [255, 255, 0],
      },
    },
  },
  entities: { "switch.test": { icon: "mdi:power" } },
  language: "en",
  config: { time_zone: "UTC" },
  callWS: async () => {
    throw new Error("not used");
  },
};

test("light uses its reported colour and configured icon with readable text", () => {
  const appearance = entityAppearance(hass, "light.test");
  assert.equal(appearance.background, "#ffff00");
  assert.equal(appearance.foreground, "#000000");
  assert.equal(appearance.icon, "mdi:lamp");
  assert.equal(appearance.name, "Test light");
  hass.states["light.test"]!.attributes.rgb_color = [0, 0, 30];
  assert.equal(entityAppearance(hass, "light.test").foreground, "#ffffff");
});

test("missing and invalid colours use a stable fallback, without losing registry icons", () => {
  hass.states["light.test"]!.attributes.rgb_color = [256, 0, 0];
  const invalid = entityAppearance(hass, "light.test").background;
  hass.states["light.test"]!.attributes.rgb_color = undefined;
  assert.equal(entityAppearance(hass, "light.test").background, invalid);
  assert.equal(entityAppearance(hass, "switch.test").icon, "mdi:power");
  assert.equal(
    entityAppearance(null, "cover.missing").icon,
    "mdi:window-shutter",
  );
  assert.equal(entityAppearance(null, "cover.missing").name, "cover.missing");
});

test("duplicate names use HA device and area context instead of entity IDs", () => {
  const states = {
    "light.one": {
      entity_id: "light.one",
      state: "on",
      attributes: { friendly_name: "Licht" },
    },
    "light.two": {
      entity_id: "light.two",
      state: "off",
      attributes: { friendly_name: "Licht" },
    },
    "switch.one": {
      entity_id: "switch.one",
      state: "off",
      attributes: { friendly_name: "Heater" },
    },
  };
  const labels = entityLabels(
    {
      ...hass,
      states,
      entities: {
        "light.one": { device_id: "one" },
        "light.two": { device_id: "two" },
      },
      devices: {
        one: { name: "Deckenlampe", area_id: "living" },
        two: {
          name: "Stehlampe",
          name_by_user: "Leselampe",
          area_id: "living",
        },
      },
      areas: { living: { name: "Wohnzimmer" } },
    },
    ["light.one", "light.two", "light.one", "switch.one", "cover.missing"],
  );
  assert.equal(labels.get("light.one"), "Licht (Deckenlampe · Wohnzimmer)");
  assert.equal(labels.get("light.two"), "Licht (Leselampe · Wohnzimmer)");
  assert.equal(labels.get("switch.one"), "Heater");
  assert.equal(labels.get("cover.missing"), "cover.missing");
});

test("HA state names use the object ID only when the friendly name is missing", () => {
  const state = { entity_id: "light.licht_5", state: "on", attributes: {} };
  assert.equal(
    entityAppearance(
      { ...hass, states: { [state.entity_id]: state } },
      state.entity_id,
    ).name,
    "licht 5",
  );
});

test("uses Home Assistant's formatted entity name and configured registry icon", () => {
  const formatted: HomeAssistant = {
    ...hass,
    entities: { "light.test": { icon: "mdi:ceiling-light" } },
    formatEntityName: () => "Wohnzimmer Deckenlicht",
  };
  assert.equal(
    entityAppearance(formatted, "light.test").name,
    "Wohnzimmer Deckenlicht",
  );
  assert.equal(
    entityAppearance(formatted, "light.test").icon,
    "mdi:ceiling-light",
  );
});
