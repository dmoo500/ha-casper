import type { HomeAssistant } from "../types";

const COLORS = [
  "#1565c0",
  "#7b1fa2",
  "#00695c",
  "#ad1457",
  "#4527a0",
  "#c62828",
  "#2e7d32",
  "#6d4c41",
  "#00838f",
  "#ef6c00",
  "#5d4037",
  "#3949ab",
];
const ICONS: Record<string, string> = {
  light: "mdi:lightbulb",
  switch: "mdi:toggle-switch",
  cover: "mdi:window-shutter",
  media_player: "mdi:speaker",
};

function automaticColor(id: string): string {
  let hash = 0;
  for (const char of id)
    hash = (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0;
  return COLORS[hash % COLORS.length]!;
}

export function entityAppearance(hass: HomeAssistant | null, id: string) {
  const state = hass?.states[id];
  const domain = id.split(".")[0] ?? "";
  const rgb = state?.attributes.rgb_color;
  const validRgb =
    domain === "light" &&
    Array.isArray(rgb) &&
    rgb.length === 3 &&
    rgb.every((value) => Number.isInteger(value) && value >= 0 && value <= 255);
  const background = validRgb
    ? `#${rgb.map((value: number) => value.toString(16).padStart(2, "0")).join("")}`
    : automaticColor(id);
  const channels = [1, 3, 5].map((index) => {
    const channel = parseInt(background.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance =
    0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!;
  const icon = state?.attributes.icon;
  return {
    name:
      (state && hass?.formatEntityName?.(state)) ||
      state?.attributes.friendly_name ||
      (state ? id.split(".").slice(1).join(".").replaceAll("_", " ") : id),
    icon:
      hass?.entities?.[id]?.icon ||
      (typeof icon === "string" && icon) ||
      hass?.entities?.[id]?.original_icon ||
      ICONS[domain] ||
      "mdi:help-circle-outline",
    background,
    foreground: luminance > 0.179 ? "#000000" : "#ffffff",
  };
}

export function entityLabels(hass: HomeAssistant | null, ids: string[]) {
  const names = new Map(
    [...new Set(ids)].map((id) => [id, entityAppearance(hass, id).name]),
  );
  const counts = new Map<string, number>();
  for (const name of names.values())
    counts.set(name, (counts.get(name) ?? 0) + 1);
  return new Map(
    [...names].map(([id, name]) => {
      if ((counts.get(name) ?? 0) < 2) return [id, name];
      const entity = hass?.entities?.[id];
      const device = entity?.device_id
        ? hass?.devices?.[entity.device_id]
        : undefined;
      const deviceName = device?.name_by_user || device?.name;
      const areaId = entity?.area_id ?? device?.area_id;
      const areaName = areaId ? hass?.areas?.[areaId]?.name : undefined;
      const context = [deviceName, areaName].filter(
        (part): part is string => !!part && part !== name,
      );
      return [
        id,
        context.length
          ? `${name} (${[...new Set(context)].join(" · ")})`
          : name,
      ];
    }),
  );
}
