import type { Entry } from "../types";
import { MAX_DURATION } from "./time.ts";

const DAY = 1440;
const WEEK = 7 * DAY;

function overlap(
  start: number,
  end: number,
  entry: Entry,
): [number, number] | null {
  const entryStart = entry.day * DAY + entry.start;
  const first = Math.floor((start - entryStart - entry.duration) / WEEK) + 1;
  const last = Math.ceil((end - entryStart) / WEEK) - 1;
  if (first > last) return null;
  const clamp = (n: number) => Math.max(first, Math.min(last, n));
  const shifts = [
    first,
    last,
    clamp(Math.floor((start - entryStart) / WEEK)),
    clamp(Math.ceil((start - entryStart) / WEEK)),
    clamp(Math.ceil((end - entryStart - entry.duration) / WEEK)),
  ];
  return (
    shifts
      .map((shift) => {
        const shifted = entryStart + shift * WEEK;
        return {
          bounds: [
            Math.min(start, shifted),
            Math.max(end, shifted + entry.duration),
          ] as [number, number],
          distance: Math.abs(shifted - start),
        };
      })
      .sort(
        (a, b) =>
          a.bounds[1] - a.bounds[0] - (b.bounds[1] - b.bounds[0]) ||
          a.distance - b.distance ||
          a.bounds[0] - b.bounds[0],
      )[0]?.bounds ?? null
  );
}

export function mergeHistoryEntries(
  existing: Entry[],
  proposals: Entry[],
): Entry[] {
  const originalOrder = new Map(
    existing.map((entry, index) => [entry.id, index]),
  );
  const result = [...existing];
  for (const proposal of proposals) {
    let start = proposal.day * DAY + proposal.start;
    let end = start + proposal.duration;
    let preferred = proposal;
    let rank = Infinity;
    let insertion = result.length;
    let matched = true;
    while (matched) {
      matched = false;
      for (let index = 0; index < result.length; index++) {
        const entry = result[index]!;
        if (entry.entity_id !== proposal.entity_id) continue;
        const combined = overlap(start, end, entry);
        if (!combined) continue;
        [start, end] = combined;
        if (end - start > MAX_DURATION)
          throw new RangeError("Merged duration exceeds 52 weeks");
        const entryRank = originalOrder.get(entry.id) ?? Infinity;
        if (preferred === proposal || entryRank < rank) {
          preferred = entry;
          rank = entryRank;
        }
        insertion = Math.min(insertion, index);
        result.splice(index, 1);
        matched = true;
        break;
      }
    }
    const weekStart = ((start % WEEK) + WEEK) % WEEK;
    result.splice(insertion, 0, {
      ...preferred,
      day: Math.floor(weekStart / DAY),
      start: weekStart % DAY,
      duration: end - start,
    });
  }
  return result;
}
