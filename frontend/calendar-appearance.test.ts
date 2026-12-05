import { strict as assert } from "node:assert";
import { test } from "node:test";
import { entityAppearance } from "./calendar-appearance.ts";
import type { HomeAssistant } from "./types.ts";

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
