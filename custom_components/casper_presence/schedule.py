"""Generate stable, local-time occurrences from weekly schedules."""

from dataclasses import dataclass
from datetime import UTC, date, datetime, time, timedelta, tzinfo
from hashlib import sha256
from random import Random


@dataclass(frozen=True, slots=True)
class Occurrence:
    """A single generated device interval."""

    entry_id: str
    source_date: date
    start: datetime
    end: datetime
    selected: bool


def _local_time(day: date, minute: int, zone: tzinfo) -> datetime | None:
    naive = datetime.combine(day, time.min) + timedelta(minutes=minute)
    local = naive.replace(tzinfo=zone, fold=0)
    if local.astimezone(UTC).astimezone(zone).replace(tzinfo=None) != naive:
        return None
    return local


def occurrence(entry: dict, day: date, zone: tzinfo, seed: str) -> Occurrence | None:
    """Generate an interval without changing it after restarts.

    Nonexistent local times during a daylight-saving transition are skipped.
    """
    if day.weekday() != entry["day"] or not entry["enabled"]:
        return None

    key = f"{seed}:{entry['id']}:{day.isoformat()}".encode()
    rng = Random(int.from_bytes(sha256(key).digest(), "big"))
    selected = rng.randrange(100) < entry["probability"]
    offset = rng.randint(-entry["jitter"], entry["jitter"])
    start = _local_time(day, entry["start"] + offset, zone)
    end = _local_time(day, entry["start"] + offset + entry["duration"], zone)
    if start is None or end is None or end.astimezone(UTC) <= start.astimezone(UTC):
        return None
    return Occurrence(entry["id"], day, start, end, selected)
