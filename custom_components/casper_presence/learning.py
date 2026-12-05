"""Derive candidate intervals from complete days of device history."""

from dataclasses import dataclass
from itertools import pairwise
from statistics import median


@dataclass(frozen=True, slots=True)
class Interval:
    """An observed interval, in local minutes from the start of its day."""

    start: int
    end: int

    def __post_init__(self) -> None:
        if not 0 <= self.start < 1440:
            raise ValueError("start must be within the day")
        if not self.start < self.end <= self.start + 1440:
            raise ValueError("end must follow start within 24 hours")


@dataclass(frozen=True, slots=True)
class Candidate:
    """An editable proposal and its frequency across the supplied days."""

    start: int
    end: int
    observed_days: int
    total_days: int

    @property
    def probability(self) -> float:
        return self.observed_days / self.total_days


def propose_intervals(
    days: list[list[Interval]],
    *,
    partial_days: list[list[Interval]] | None = None,
    matching_window_minutes: int = 60,
) -> list[Candidate]:
    """Combine similarly timed intervals without counting one day twice.

    Each item in days must represent a complete, usable historical day for the
    same weekday. Partial days contribute only to intervals observed on them.
    """
    if matching_window_minutes < 0:
        raise ValueError("matching_window_minutes must not be negative")
    if not days and not partial_days:
        return []

    clusters: list[list[tuple[Interval, bool]]] = []
    for intervals, partial in [(day, False) for day in days] + [
        (day, True) for day in partial_days or []
    ]:
        ordered = sorted(intervals, key=lambda interval: interval.start)
        if any(left.end > right.start for left, right in pairwise(ordered)):
            raise ValueError("intervals from one day must not overlap")
        used: set[int] = set()
        for interval in ordered:
            eligible = [
                (abs(interval.start - median(item.start for item, _ in cluster)), index)
                for index, cluster in enumerate(clusters)
                if index not in used
                and abs(interval.start - median(item.start for item, _ in cluster))
                <= matching_window_minutes
            ]
            if eligible:
                _, index = min(eligible)
                clusters[index].append((interval, partial))
            else:
                index = len(clusters)
                clusters.append([(interval, partial)])
            used.add(index)

    candidates = []
    for cluster in clusters:
        start = round(median(item.start for item, _ in cluster))
        duration = round(median(item.end - item.start for item, _ in cluster))
        total_days = len(days) + sum(partial for _, partial in cluster)
        candidates.append(Candidate(start, start + duration, len(cluster), total_days))
    return sorted(candidates, key=lambda candidate: candidate.start)
