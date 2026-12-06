import type { Entry, HomeAssistant, Label } from "../types";

export type CalendarGrouping = "all" | "area" | "label";

export interface CalendarGroup {
  id: string;
  name: string;
  entries: Entry[];
}

export function calendarGroups(
  entries: Entry[],
  hass: HomeAssistant,
  grouping: CalendarGrouping,
  labels: Label[],
  unassigned: string,
): CalendarGroup[] {
  if (grouping === "all") return [{ id: "all", name: "", entries }];

  const groups = new Map<string, CalendarGroup>();
  const labelNames = new Map(
    labels.map((label) => [label.label_id, label.name]),
  );
  for (const entry of entries) {
    const entity = hass.entities?.[entry.entity_id];
    const devices = [];
    const seen = new Set<string>();
    let deviceId = entity?.device_id;
    while (deviceId && !seen.has(deviceId)) {
      seen.add(deviceId);
      const device = hass.devices?.[deviceId];
      if (!device) break;
      devices.push(device);
      deviceId = device.parent_device_id;
    }
    const areaId =
      entity?.area_id ?? devices.find((device) => device.area_id)?.area_id;
    const area = areaId ? hass.areas?.[areaId] : undefined;
    const ids =
      grouping === "area"
        ? areaId
          ? [areaId]
          : []
        : [
            ...new Set([
              ...(entity?.labels ?? []),
              ...devices.flatMap((device) => device.labels ?? []),
              ...(area?.labels ?? []),
            ]),
          ];
    for (const id of ids.length ? ids : [null]) {
      const key = id === null ? "unassigned" : `id:${id}`;
      const name =
        id === null
          ? unassigned
          : grouping === "area"
            ? (hass.areas?.[id]?.name ?? id)
            : (labelNames.get(id) ?? id);
      let group = groups.get(key);
      if (!group) {
        group = { id: key, name, entries: [] };
        groups.set(key, group);
      }
      group.entries.push(entry);
    }
  }
  return [...groups.values()].sort(
    (a, b) =>
      Number(a.id === "unassigned") - Number(b.id === "unassigned") ||
      a.name.localeCompare(b.name) ||
      a.id.localeCompare(b.id),
  );
}
