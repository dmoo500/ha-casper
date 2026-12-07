"""Verify that scheduling cannot replay or control disabled devices."""

from datetime import UTC, datetime, timedelta
from unittest.mock import AsyncMock
from uuid import uuid4

import pytest
import voluptuous as vol
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from custom_components.casper_presence.manager import CasperManager, PlanConflict


def make_entry(now, **overrides):
    return {
        "id": str(uuid4()),
        "entity_id": "light.test",
        "day": now.weekday(),
        "start": now.hour * 60 + now.minute,
        "duration": 30,
        "jitter": 0,
        "probability": 100,
        "enabled": True,
        "mode": "power",
        "end_action": "off",
        "script": "",
        "media_id": "",
        "media_type": "",
    } | overrides


@pytest.fixture
async def manager(hass, monkeypatch):
    manager = CasperManager(hass)
    await manager.async_load()
    hass.states.async_set("light.test", "off")
    monkeypatch.setattr(type(hass.services), "async_call", AsyncMock())
    return manager


async def test_switch_gates_actions_and_never_replays(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(now)
    await manager.async_save_plan([entry], [], 0)
    await manager.async_tick(now)
    hass.services.async_call.assert_not_called()
    await manager.async_set_enabled(True)
    await manager.async_tick(now + timedelta(minutes=1))
    hass.services.async_call.assert_not_called()
    await manager.async_tick(now)
    await manager.async_tick(now)
    assert hass.services.async_call.await_count == 1
    await manager.async_tick(now + timedelta(minutes=30))
    await manager.async_tick(now + timedelta(minutes=30))
    assert hass.services.async_call.await_count == 2
    assert hass.services.async_call.await_args_list[0].args[:2] == ("light", "turn_on")
    assert hass.services.async_call.await_args_list[1].args[:2] == ("light", "turn_off")


@pytest.mark.parametrize(
    ("direction", "expected"),
    [
        (None, ("open_cover", "close_cover")),
        ("open", ("open_cover", "close_cover")),
        ("close", ("close_cover", "open_cover")),
    ],
)
async def test_cover_direction_is_persisted_and_executed(manager, hass, direction, expected):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    hass.states.async_set("cover.blind", "open")
    entry = make_entry(now, entity_id="cover.blind")
    if direction:
        entry["cover_start"] = direction
    await manager.async_save_plan([entry], [], 0)
    restored = CasperManager(hass)
    await restored.async_load()
    assert restored.data["entries"] == [entry]
    await manager.async_set_enabled(True)
    await manager.async_tick(now)
    restored = CasperManager(hass)
    await restored.async_load()
    await restored.async_tick(now + timedelta(minutes=30))
    assert [call.args[1] for call in hass.services.async_call.await_args_list] == list(expected)


async def test_cover_direction_rejected_for_other_devices(manager):
    now = dt_util.now()
    with pytest.raises(vol.Invalid):
        await manager.async_save_plan([make_entry(now, cover_start="close")], [], 0)


async def test_cover_direction_respects_no_end_action_and_script_mode(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    hass.states.async_set("cover.blind", "open")
    hass.states.async_set("script.test", "off")
    entry = make_entry(now, entity_id="cover.blind", cover_start="close", end_action="none")
    await manager.async_save_plan([entry], [], 0)
    await manager.async_set_enabled(True)
    await manager.async_tick(now)
    await manager.async_tick(now + timedelta(minutes=30))
    assert [call.args[1] for call in hass.services.async_call.await_args_list] == ["close_cover"]
    hass.services.async_call.reset_mock()
    scripted = make_entry(
        now, entity_id="cover.blind", cover_start="close", mode="script", script="script.test"
    )
    await manager._call_action(scripted, True)
    await manager._call_action(scripted, False)
    assert [call.args[:2] for call in hass.services.async_call.await_args_list] == [
        ("script", "turn_on"),
        ("cover", "close_cover"),
    ]


async def test_disabling_mid_interval_never_turns_off_device(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    await manager.async_save_plan([make_entry(now)], [], 0)
    await manager.async_set_enabled(True)
    await manager.async_tick(now)
    await manager.async_set_enabled(False)
    await manager.async_tick(now + timedelta(minutes=30))
    await manager.async_set_enabled(True)
    await manager.async_tick(now + timedelta(minutes=31))
    assert hass.services.async_call.await_count == 1
    assert not manager.data["active"]


async def test_running_interval_keeps_end_when_plan_changes(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    await manager.async_save_plan([make_entry(now)], [], 0)
    await manager.async_set_enabled(True)
    await manager.async_tick(now)
    await manager.async_save_plan([], [], 1)
    await manager.async_tick(now + timedelta(minutes=30))
    assert hass.services.async_call.await_args_list[1].args[:2] == ("light", "turn_off")


async def test_overlapping_intervals_do_not_interrupt_each_other(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    await manager.async_save_plan([make_entry(now), make_entry(now + timedelta(minutes=5))], [], 0)
    await manager.async_set_enabled(True)
    await manager.async_tick(now)
    await manager.async_tick(now + timedelta(minutes=5))
    assert hass.services.async_call.await_count == 1
    assert "overlapping" in manager.data["last_error"]


async def test_failed_start_does_not_run_end_action(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    await manager.async_save_plan([make_entry(now)], [], 0)
    await manager.async_set_enabled(True)
    hass.services.async_call.side_effect = HomeAssistantError("test failure")
    await manager.async_tick(now)
    await manager.async_tick(now + timedelta(minutes=30))
    assert hass.services.async_call.await_count == 1
    assert "test failure" in manager.data["last_error"]


async def test_revision_and_overlapping_control_windows(manager):
    now = dt_util.now()
    first = {
        "id": str(uuid4()),
        "start": "2026-07-01T10:00",
        "end": "2026-07-28T10:00",
        "enabled": True,
    }
    second = first | {"id": str(uuid4()), "start": "2026-07-27T10:00"}
    with pytest.raises(vol.Invalid):
        await manager.async_save_plan([], [first, second], 0)
    await manager.async_save_plan([], [first], 0)
    with pytest.raises(PlanConflict):
        await manager.async_save_plan([make_entry(now)], [], 0)
    assert manager.data["windows"] == [first]


async def test_absolute_activation_boundaries_and_manual_override(manager, hass):
    from custom_components.casper_presence.model import control_time

    start = control_time("2026-12-07T05:30", dt_util.get_default_time_zone())
    window = {
        "id": str(uuid4()),
        "start": "2026-12-07T05:30",
        "end": "2027-01-04T05:30",
        "enabled": True,
    }
    await manager.async_save_plan([], [window], 0)
    await manager.async_tick(start)
    assert manager.data["enabled"]
    await manager.async_set_enabled(False)
    await manager.async_tick(start)
    assert not manager.data["enabled"]
    await manager.async_set_enabled(True)
    await manager.async_tick(start + timedelta(days=28))
    assert not manager.data["enabled"]
    hass.services.async_call.assert_not_called()


async def test_missed_absolute_boundary_is_not_replayed(manager):
    from custom_components.casper_presence.model import control_time

    start = control_time("2026-12-07T05:30", dt_util.get_default_time_zone())
    window = {
        "id": str(uuid4()),
        "start": "2026-12-07T05:30",
        "end": "2026-12-28T05:30",
        "enabled": True,
    }
    await manager.async_save_plan([], [window], 0)
    await manager.async_tick(start + timedelta(minutes=1))
    assert not manager.data["enabled"]


async def test_schedule_switch_suppresses_boundaries_not_manual_control(manager, hass):
    from custom_components.casper_presence.model import control_time

    start = control_time("2026-12-07T05:30", dt_util.get_default_time_zone())
    window = {
        "id": str(uuid4()),
        "start": "2026-12-07T05:30",
        "end": "2026-12-28T05:30",
        "enabled": True,
    }
    await manager.async_save_plan([], [window], 0)
    await manager.async_set_schedule_enabled(False)
    await manager.async_tick(start)
    assert not manager.data["enabled"]
    await manager.async_set_enabled(True)
    await manager.async_set_schedule_enabled(True)
    await manager.async_tick(start + timedelta(minutes=1))
    assert manager.data["enabled"]
    await manager.async_tick(start + timedelta(days=21))
    assert not manager.data["enabled"]
    hass.services.async_call.assert_not_called()


async def test_existing_plan_gains_enabled_schedule_without_losing_state(manager, hass):
    old = dict(manager.data)
    old.pop("schedule_enabled")
    old["enabled"] = True
    await manager.store.async_save(old)
    restored = CasperManager(hass)
    await restored.async_load()
    assert restored.data["schedule_enabled"] is True
    assert restored.data["enabled"] is True
    assert (await restored.store.async_load())["schedule_enabled"] is True


async def test_next_planned_device_action_accounts_for_active_repetitions(manager):
    start = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(start, duration=8 * 1440)
    excluded = make_entry(start + timedelta(minutes=10), probability=0)
    await manager.async_save_plan([entry, excluded], [], 0)
    assert manager.next_device_action(start - timedelta(minutes=1))["time"] == start.astimezone(UTC)
    await manager.async_set_enabled(True)
    await manager.async_tick(start)
    assert manager.next_device_action(start + timedelta(days=2)) is None
    result = manager.next_device_action(start + timedelta(days=9))
    assert result["phase"] == "start"
    assert result["time"] == (start + timedelta(days=14)).astimezone(UTC)


async def test_next_planned_device_action_shows_active_end_and_no_action(manager):
    start = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(start)
    await manager.async_save_plan([entry], [], 0)
    await manager.async_set_enabled(True)
    await manager.async_tick(start)
    result = manager.next_device_action(start + timedelta(minutes=1))
    assert result == {
        "time": (start + timedelta(minutes=30)).astimezone(UTC),
        "entity_id": "light.test",
        "entry_id": entry["id"],
        "phase": "end",
    }
    await manager.async_save_plan([], [], 1)
    await manager.async_tick(start + timedelta(minutes=30))
    assert manager.next_device_action(start + timedelta(minutes=31)) is None


async def test_overlapping_weekly_repetitions_extend_without_retrigger(manager, hass):
    start = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(start, duration=28 * 1440)
    await manager.async_save_plan([entry], [], 0)
    await manager.async_set_enabled(True)
    await manager.async_tick(start)
    for week in range(1, 5):
        await manager.async_tick(start + timedelta(weeks=week))
    assert hass.services.async_call.await_count == 1
    active = next(iter(manager.data["active"].values()))
    assert datetime.fromisoformat(active["end"]) == (start + timedelta(weeks=8)).astimezone(UTC)
    await manager.async_save_plan([], [], 1)
    await manager.async_tick(start + timedelta(weeks=8))
    assert hass.services.async_call.await_count == 2
    assert hass.services.async_call.await_args_list[-1].args[:2] == ("light", "turn_off")


def test_activation_rejects_daylight_saving_gap_and_fold():
    from zoneinfo import ZoneInfo

    from custom_components.casper_presence.model import control_time

    zone = ZoneInfo("Europe/Zurich")
    for value in ("2026-03-29T02:30", "2026-10-25T02:30"):
        with pytest.raises(vol.Invalid):
            control_time(value, zone)
