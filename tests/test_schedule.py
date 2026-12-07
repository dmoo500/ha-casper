"""Tests for deterministic weekly schedule generation."""

from datetime import UTC, date
from zoneinfo import ZoneInfo

from custom_components.casper_presence.schedule import occurrence


def entry(**overrides):
    result = {
        "id": "test",
        "day": 0,
        "start": 330,
        "duration": 120,
        "jitter": 60,
        "probability": 100,
        "enabled": True,
    }
    return result | overrides


def test_randomization_is_stable_and_preserves_duration():
    day = date(2026, 12, 7)
    zone = ZoneInfo("Europe/Zurich")
    first = occurrence(entry(), day, zone, "seed")
    assert first == occurrence(entry(), day, zone, "seed")
    assert first is not None
    assert 270 <= first.start.hour * 60 + first.start.minute <= 390
    assert (first.end.astimezone(UTC) - first.start.astimezone(UTC)).total_seconds() == 7200
    assert first.selected


def test_five_minute_randomization_shifts_start_and_end_together():
    day = date(2026, 12, 7)
    zone = ZoneInfo("Europe/Zurich")
    offsets = set()
    for seed in range(50):
        result = occurrence(entry(jitter=5), day, zone, str(seed))
        assert result is not None
        offset = result.start.hour * 60 + result.start.minute - 330
        offsets.add(offset)
        assert -5 <= offset <= 5
        assert (result.end - result.start).total_seconds() == 7200
    assert len(offsets) > 1


def test_probability_and_weekday():
    zone = ZoneInfo("Europe/Zurich")
    monday = date(2026, 12, 7)
    result = occurrence(entry(probability=0), monday, zone, "seed")
    assert result is not None and not result.selected
    assert occurrence(entry(), date(2026, 12, 8), zone, "seed") is None


def test_daylight_saving_gap_is_not_executed():
    zone = ZoneInfo("Europe/Zurich")
    sunday = date(2026, 3, 29)
    assert occurrence(entry(day=6, start=150, jitter=0), sunday, zone, "seed") is None


def test_randomization_can_cross_midnight():
    zone = ZoneInfo("Europe/Zurich")
    monday = date(2026, 12, 7)
    result = occurrence(entry(start=1430, duration=30, jitter=0), monday, zone, "seed")
    assert result is not None
    assert result.end.date() == date(2026, 12, 8)
