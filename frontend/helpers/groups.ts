import type { Proposal } from "../types";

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
