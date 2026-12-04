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
    days: list[list[Interval]], *, matching_window_minutes: int = 60
) -> list[Candidate]:
    """Combine similarly timed intervals without counting one day twice.

    Each item in days must represent a complete, usable historical day for the
    same weekday. An empty list means the device was not active that day.
    """
    if matching_window_minutes < 0:
        raise ValueError("matching_window_minutes must not be negative")
    if not days:
        return []

    clusters: list[list[Interval]] = []
    for intervals in days:
        ordered = sorted(intervals, key=lambda interval: interval.start)
        if any(left.end > right.start for left, right in pairwise(ordered)):
            raise ValueError("intervals from one day must not overlap")
        used: set[int] = set()
        for interval in ordered:
            eligible = [
                (abs(interval.start - median(item.start for item in cluster)), index)
                for index, cluster in enumerate(clusters)
                if index not in used
                and abs(interval.start - median(item.start for item in cluster))
                <= matching_window_minutes
            ]
            if eligible:
                _, index = min(eligible)
                clusters[index].append(interval)
            else:
                index = len(clusters)
                clusters.append([interval])
            used.add(index)

    candidates = []
    for cluster in clusters:
        start = round(median(item.start for item in cluster))
        duration = round(median(item.end - item.start for item in cluster))
        candidates.append(Candidate(start, start + duration, len(cluster), len(days)))
    return sorted(candidates, key=lambda candidate: candidate.start)
