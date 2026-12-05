import type { Entry, Proposal } from "./types";

export function groupEntries(entries: Entry[], name: (id: string) => string) {
  const byEntity = new Map<string, Entry[]>();
  for (const entry of entries) {
    const group = byEntity.get(entry.entity_id) ?? [];
    group.push(entry);
    byEntity.set(entry.entity_id, group);
  }
  return [...byEntity]
    .map(([id, group]) => ({
      id,
      name: name(id),
      entries: group.sort((a, b) => a.day - b.day || a.start - b.start),
    }))
    .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
}

export function groupProposals(proposals: Proposal[], days: string[]) {
  return days
    .map((label, day) => ({
      day,
      label,
      items: proposals
        .filter((item) => item.day === day)
        .sort((a, b) => a.start - b.start),
    }))
    .filter((group) => group.items.length);
}
