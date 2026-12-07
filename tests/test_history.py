"""Verify Recorder state conversion without using a real installation."""

from datetime import date, datetime
from types import SimpleNamespace
from zoneinfo import ZoneInfo

import pytest
from homeassistant.exceptions import HomeAssistantError

from custom_components.casper_presence.history import learn_from_states, period_days

ZONE = ZoneInfo("Europe/Zurich")


def test_rolling_history_periods_and_two_year_limit():
    assert period_days(date(2024, 3, 31), 1, "months") == 31
    assert period_days(date(2023, 3, 31), 1, "months") == 31
    assert period_days(date(2024, 2, 29), 12, "months") == 366
    assert period_days(date(2024, 3, 1), 24, "months") == 731
    assert period_days(date(2026, 12, 6), 2, "weeks") == 14
    assert period_days(date(2026, 12, 6), 1, "days") == 1
    with pytest.raises(HomeAssistantError):
        period_days(date(2026, 12, 6), 25, "months")
    with pytest.raises(HomeAssistantError):
        period_days(date(2026, 12, 6), 105, "weeks")
    with pytest.raises(HomeAssistantError):
        period_days(date(2023, 3, 1), 731, "days")
    with pytest.raises(HomeAssistantError):
        period_days(date(2026, 12, 6), 0, "days")


def sample(year, month, day, hour, minute, value):
    return SimpleNamespace(
        last_updated=datetime(year, month, day, hour, minute, tzinfo=ZONE),
        state=value,
    )


def test_frequency_uses_complete_days_and_ignores_unknown_data():
    states = [
        sample(2026, 11, 30, 0, 0, "off"),
        sample(2026, 11, 30, 5, 30, "on"),
        sample(2026, 11, 30, 7, 30, "off"),
        sample(2026, 12, 7, 5, 40, "on"),
        sample(2026, 12, 7, 7, 10, "off"),
        sample(2026, 12, 14, 12, 0, "unavailable"),
        sample(2026, 12, 15, 0, 0, "off"),
    ]
    result = learn_from_states(
        "light.test",
        states,
        datetime(2026, 11, 30).date(),
        datetime(2026, 12, 21).date(),
        ZONE,
    )
    (candidate,) = [item for item in result["proposals"] if item["day"] == 0]
    assert candidate["start"] == 335
    assert candidate["duration"] == 105
    assert candidate["probability"] == 100
    assert (candidate["observed_days"], candidate["total_days"]) == (2, 2)


def test_history_frequency_is_rounded_to_supported_level():
    states = [
        sample(2026, 11, 30, 0, 0, "off"),
        sample(2026, 11, 30, 18, 0, "on"),
        sample(2026, 11, 30, 19, 0, "off"),
        sample(2026, 12, 7, 18, 0, "on"),
        sample(2026, 12, 7, 19, 0, "off"),
    ]
    result = learn_from_states("light.test", states, date(2026, 11, 30), date(2026, 12, 21), ZONE)
    (candidate,) = [item for item in result["proposals"] if item["day"] == 0]
    assert (candidate["observed_days"], candidate["total_days"], candidate["probability"]) == (
        2,
        3,
        75,
    )


def test_cross_midnight_interval_and_unfinished_event():
    states = [
        sample(2026, 11, 30, 0, 0, "off"),
        sample(2026, 11, 30, 23, 30, "on"),
        sample(2026, 12, 1, 0, 30, "off"),
        sample(2026, 12, 7, 23, 30, "on"),
    ]
    result = learn_from_states(
        "light.test",
        states,
        datetime(2026, 11, 30).date(),
        datetime(2026, 12, 8).date(),
        ZONE,
    )
    (candidate,) = [item for item in result["proposals"] if item["day"] == 0]
    assert candidate["start"] == 1410
    assert candidate["duration"] == 60
    assert candidate["total_days"] == 1


def test_overnight_interval_ignores_repeated_on_state_until_off():
    states = [
        sample(2026, 11, 30, 0, 0, "off"),
        sample(2026, 11, 30, 23, 0, "on"),
        sample(2026, 12, 1, 0, 10, "on"),
        sample(2026, 12, 1, 1, 0, "off"),
    ]
    result = learn_from_states(
        "light.test",
        states,
        datetime(2026, 11, 30).date(),
        datetime(2026, 12, 2).date(),
        ZONE,
    )
    (candidate,) = result["proposals"]
    assert (candidate["day"], candidate["start"], candidate["duration"]) == (0, 1380, 120)
    assert result["usable_days"] == 2


def test_overnight_interval_with_unknown_state_is_not_assumed_off():
    states = [
        sample(2026, 11, 30, 0, 0, "off"),
        sample(2026, 11, 30, 23, 0, "on"),
        sample(2026, 12, 1, 0, 10, "unavailable"),
        sample(2026, 12, 1, 1, 0, "off"),
    ]
    result = learn_from_states(
        "light.test",
        states,
        datetime(2026, 11, 30).date(),
        datetime(2026, 12, 2).date(),
        ZONE,
    )
    assert result["proposals"] == []
    assert result["usable_days"] == 0


def test_complete_intervals_are_kept_when_other_times_are_unknown():
    states = [
        sample(2026, 11, 30, 0, 0, "off"),
        sample(2026, 11, 30, 6, 0, "unknown"),
        sample(2026, 11, 30, 6, 5, "on"),
        sample(2026, 11, 30, 8, 0, "off"),
        sample(2026, 11, 30, 15, 0, "on"),
        sample(2026, 11, 30, 21, 0, "off"),
    ]
    result = learn_from_states(
        "light.test",
        states,
        datetime(2026, 11, 30).date(),
        datetime(2026, 12, 1).date(),
        ZONE,
    )
    (candidate,) = result["proposals"]
    assert (candidate["day"], candidate["start"], candidate["duration"]) == (0, 900, 360)
    assert (candidate["observed_days"], candidate["total_days"]) == (1, 1)
    assert result["usable_days"] == 0
    assert result["partial_days"] == 1


def test_midnight_start_is_observed_when_previous_state_was_off():
    states = [
        sample(2026, 11, 29, 23, 0, "off"),
        sample(2026, 11, 30, 0, 0, "on"),
        sample(2026, 11, 30, 1, 0, "off"),
    ]
    result = learn_from_states(
        "light.test",
        states,
        datetime(2026, 11, 30).date(),
        datetime(2026, 12, 1).date(),
        ZONE,
    )
    (candidate,) = result["proposals"]
    assert (candidate["start"], candidate["duration"]) == (0, 60)


def test_diagnostics_summarize_dropped_and_complete_intervals():
    states = [
        sample(2026, 11, 29, 23, 0, "off"),
        sample(2026, 11, 30, 6, 0, "unknown"),
        sample(2026, 11, 30, 6, 5, "on"),
        sample(2026, 11, 30, 8, 0, "off"),
        sample(2026, 11, 30, 9, 0, "on"),
        sample(2026, 11, 30, 9, 0, "off"),
        sample(2026, 11, 30, 15, 0, "on"),
        sample(2026, 11, 30, 21, 0, "off"),
        sample(2026, 11, 30, 23, 0, "on"),
        sample(2026, 12, 1, 0, 10, "unavailable"),
    ]
    result = learn_from_states(
        "light.test", states, datetime(2026, 11, 30).date(), datetime(2026, 12, 2).date(), ZONE
    )
    assert result["diagnostics"] == {
        "format": 1,
        "timezone": "Europe/Zurich",
        "samples": 10,
        "days": [
            {
                "date": "2026-11-30",
                "initial": False,
                "on": 4,
                "off": 3,
                "unknown": 1,
                "intervals": 1,
                "short_intervals": 1,
                "unpaired_ends": 1,
                "unfinished": True,
                "complete_day": False,
            },
            {
                "date": "2026-12-01",
                "initial": True,
                "on": 0,
                "off": 0,
                "unknown": 1,
                "intervals": 0,
                "short_intervals": 0,
                "unpaired_ends": 0,
                "unfinished": False,
                "complete_day": False,
            },
        ],
    }
    assert len(result["proposals"]) == 1


def test_cover_history_respects_selected_direction_and_unknown_states():
    states = [
        sample(2026, 11, 29, 23, 0, "open"),
        sample(2026, 11, 30, 9, 0, "closing"),
        sample(2026, 11, 30, 10, 0, "closed"),
        sample(2026, 11, 30, 16, 0, "opening"),
        sample(2026, 11, 30, 20, 0, "closing"),
        sample(2026, 11, 30, 21, 0, "unavailable"),
        sample(2026, 11, 30, 22, 0, "open"),
    ]
    args = ("cover.blind", states, date(2026, 11, 30), date(2026, 12, 1), ZONE)
    closed = learn_from_states(*args, "close")
    (proposal,) = closed["proposals"]
    assert (proposal["start"], proposal["duration"], proposal["cover_start"]) == (540, 420, "close")
    opened = learn_from_states(*args)
    (proposal,) = opened["proposals"]
    assert (proposal["start"], proposal["duration"], proposal["cover_start"]) == (960, 240, "open")
    with pytest.raises(HomeAssistantError):
        learn_from_states("light.test", states, args[2], args[3], ZONE, "close")


def test_closed_cover_interval_can_cross_midnight():
    states = [
        sample(2026, 11, 30, 0, 0, "open"),
        sample(2026, 11, 30, 23, 0, "closed"),
        sample(2026, 12, 1, 1, 0, "open"),
    ]
    result = learn_from_states(
        "cover.blind", states, date(2026, 11, 30), date(2026, 12, 2), ZONE, "close"
    )
    (proposal,) = result["proposals"]
    assert (proposal["start"], proposal["duration"], proposal["cover_start"]) == (
        1380,
        120,
        "close",
    )
