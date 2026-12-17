"""Verify that scheduling cannot replay or control disabled devices."""

from datetime import UTC, datetime, timedelta
from unittest.mock import AsyncMock
from uuid import uuid4

import pytest
import voluptuous as vol
from homeassistant.const import EVENT_LOGBOOK_ENTRY
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from custom_components.casper_presence.manager import CasperManager, PlanConflict
from custom_components.casper_presence.model import DEFAULT_PROFILE_ID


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


def window_for(now, start=timedelta(days=-1), end=timedelta(days=400)):
    return {
        "id": str(uuid4()),
        "start": (now + start).strftime("%Y-%m-%dT%H:%M"),
        "end": (now + end).strftime("%Y-%m-%dT%H:%M"),
        "enabled": True,
    }


@pytest.fixture
async def manager(hass, monkeypatch, freezer):
    manager = CasperManager(hass)
    await manager.async_load()
    hass.states.async_set("light.test", "off")
    monkeypatch.setattr(type(hass.services), "async_call", AsyncMock())
    tick = CasperManager.async_tick

    async def tick_at_time(self, now):
        freezer.move_to(now)
        await tick(self, now)

    monkeypatch.setattr(CasperManager, "async_tick", tick_at_time)
    return manager


async def test_actions_are_limited_to_activation_period_and_never_replayed(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(now)
    window = window_for(now, timedelta(minutes=1), timedelta(minutes=60))
    await manager.async_save_plan([entry], [window], 0)
    await manager.async_tick(now)
    hass.services.async_call.assert_not_called()
    await manager.async_tick(now + timedelta(minutes=1))
    assert manager.data["enabled"]
    hass.services.async_call.assert_not_called()
    await manager.async_tick(now + timedelta(minutes=30))
    hass.services.async_call.assert_not_called()
    await manager.async_tick(now + timedelta(minutes=60))
    assert not manager.data["enabled"]


async def test_window_end_does_not_run_device_end_at_or_after_boundary(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    window = window_for(now, timedelta(0), timedelta(minutes=30))
    await manager.async_save_plan([make_entry(now)], [window], 0)
    await manager.async_tick(now)
    await manager.async_tick(now + timedelta(minutes=30))
    assert [call.args[1] for call in hass.services.async_call.await_args_list] == ["turn_on"]
    assert not manager.data["enabled"]


async def test_existing_plan_migrates_to_standard_profile(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry, window = make_entry(now), window_for(now)
    old = dict(manager.data)
    old.pop("profiles")
    old.update(entries=[entry], windows=[window])
    await manager.store.async_save(old)
    restored = CasperManager(hass)
    await restored.async_load()
    assert restored.data["profiles"] == [{"id": DEFAULT_PROFILE_ID, "name": "Standard"}]
    assert restored.data["entries"] == [entry]
    assert restored.data["windows"] == [window]
    await restored.async_tick(now)
    assert hass.services.async_call.await_count == 1


async def test_profile_switch_does_not_run_old_end_and_runs_new_profile(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    other_id = str(uuid4())
    profiles = [
        {"id": DEFAULT_PROFILE_ID, "name": "Standard"},
        {"id": other_id, "name": "Summer"},
    ]
    first = make_entry(now, duration=30)
    second = make_entry(now + timedelta(minutes=30), profile_id=other_id, duration=10)
    windows = [
        window_for(now, timedelta(0), timedelta(minutes=30)),
        window_for(now, timedelta(minutes=30), timedelta(hours=2)) | {"profile_id": other_id},
    ]
    await manager.async_save_plan([first, second], windows, 0, profiles=profiles)
    await manager.async_tick(now)
    assert manager.next_device_action(now)["entry_id"] == second["id"]
    await manager.async_tick(now + timedelta(minutes=30))
    assert [call.args[1] for call in hass.services.async_call.await_args_list] == [
        "turn_on",
        "turn_on",
    ]
    assert len(manager.data["active"]) == 1
    await manager.async_tick(now + timedelta(minutes=40))
    assert [call.args[1] for call in hass.services.async_call.await_args_list] == [
        "turn_on",
        "turn_on",
        "turn_off",
    ]


async def test_profile_switch_discards_long_running_action_after_restart(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    other_id = str(uuid4())
    profiles = [
        {"id": DEFAULT_PROFILE_ID, "name": "Standard"},
        {"id": other_id, "name": "Winter"},
    ]
    first = make_entry(now, duration=60)
    windows = [
        window_for(now, timedelta(0), timedelta(minutes=30)),
        window_for(now, timedelta(minutes=30), timedelta(hours=2)) | {"profile_id": other_id},
    ]
    await manager.async_save_plan([first], windows, 0, profiles=profiles)
    await manager.async_tick(now)
    restored = CasperManager(hass)
    await restored.async_load()
    await restored.async_tick(now + timedelta(minutes=30))
    await restored.async_tick(now + timedelta(minutes=60))
    assert not restored.data["active"]
    assert [call.args[1] for call in hass.services.async_call.await_args_list] == ["turn_on"]


async def test_migrated_active_action_survives_pause_within_same_period(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry, window = make_entry(now), window_for(now)
    await manager.async_save_plan([entry], [window], 0)
    await manager.async_tick(now)
    await manager.async_set_schedule_enabled(False)
    old = dict(manager.data)
    old.pop("profiles")
    old["active"] = {
        key: {k: v for k, v in active.items() if k != "window_id"}
        for key, active in old["active"].items()
    }
    await manager.store.async_save(old)
    restored = CasperManager(hass)
    await restored.async_load()
    assert next(iter(restored.data["active"].values()))["window_id"] == window["id"]
    await restored.async_set_schedule_enabled(True)
    await restored.async_tick(now + timedelta(minutes=30))
    assert [call.args[1] for call in hass.services.async_call.await_args_list] == [
        "turn_on",
        "turn_off",
    ]


async def test_preview_includes_only_period_profile(manager):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    other_id = str(uuid4())
    profiles = [
        {"id": DEFAULT_PROFILE_ID, "name": "Standard"},
        {"id": other_id, "name": "Winter"},
    ]
    standard = make_entry(now + timedelta(minutes=1))
    winter = make_entry(now + timedelta(minutes=1), profile_id=other_id)
    window = window_for(now, timedelta(0), timedelta(days=2)) | {"profile_id": other_id}
    await manager.async_save_plan([standard, winter], [window], 0, profiles=profiles)
    result = manager.preview(now)
    assert [(item["entry_id"], item["profile_id"], item["selected"]) for item in result] == [
        (winter["id"], other_id, True)
    ]
    assert manager.next_device_action(now)["entry_id"] == winter["id"]


async def test_preview_explains_all_reasons_for_skipping(manager):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(now + timedelta(minutes=1), probability=50)
    await manager.async_save_plan([entry], [], 0)
    manager.data["seed"] = "preview-test"
    manager.data["entries"][0]["probability"] = 0
    await manager.async_set_schedule_enabled(False)
    item = manager.preview(now)[0]
    assert not item["selected"]
    assert item["skip_reasons"] == ["schedule_paused", "no_activation_period", "random"]

    await manager.async_set_schedule_enabled(True)
    manager.data["entries"][0]["probability"] = 100
    item = manager.preview(now)[0]
    assert item["skip_reasons"] == ["no_activation_period"]

    manager.data["windows"] = [window_for(now)]
    item = manager.preview(now)[0]
    assert item["selected"]
    assert item["skip_reasons"] == []


async def test_preview_supports_30_days_without_changing_the_first_week(manager):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(now + timedelta(minutes=1))
    await manager.async_save_plan([entry], [window_for(now)], 0)
    week = manager.preview(now)
    month = manager.preview(now, 30)
    assert len(week) == 1
    assert len(month) == 5
    assert month[: len(week)] == week
    assert all(
        now <= datetime.fromisoformat(item["start"]) < now + timedelta(days=30) for item in month
    )


async def test_preview_shows_entries_without_period_when_multiple_profiles_exist(manager):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    other_id = str(uuid4())
    profiles = [
        {"id": DEFAULT_PROFILE_ID, "name": "Standard"},
        {"id": other_id, "name": "Winter"},
    ]
    standard = make_entry(now + timedelta(minutes=1))
    winter = make_entry(now + timedelta(minutes=1), profile_id=other_id)
    await manager.async_save_plan([standard, winter], [], 0, profiles=profiles)
    result = manager.preview(now)
    assert {item["entry_id"] for item in result} == {standard["id"], winter["id"]}
    assert all(item["skip_reasons"] == ["no_activation_period"] for item in result)


async def test_profiles_validate_references_and_revision_atomically(manager):
    now = dt_util.now()
    other_id = str(uuid4())
    profiles = [
        {"id": DEFAULT_PROFILE_ID, "name": "Standard"},
        {"id": other_id, "name": "Winter"},
    ]
    window = window_for(now) | {"profile_id": other_id}
    await manager.async_save_plan([], [window], 0, profiles=profiles)
    with pytest.raises(vol.Invalid):
        await manager.async_save_plan([], [window], 1, profiles=profiles[:1])
    with pytest.raises(vol.Invalid):
        await manager.async_save_plan([], [], 1, profiles=[profiles[0], profiles[0]])
    with pytest.raises(PlanConflict):
        await manager.async_save_plan([], [], 0, profiles=profiles[:1])
    assert manager.data["windows"] == [window]
    assert manager.data["profiles"] == profiles


async def test_cancel_entity_is_scoped_to_its_profile(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    other_id = str(uuid4())
    profiles = [
        {"id": DEFAULT_PROFILE_ID, "name": "Standard"},
        {"id": other_id, "name": "Winter"},
    ]
    entry = make_entry(now, profile_id=other_id)
    window = window_for(now) | {"profile_id": other_id}
    await manager.async_save_plan([entry], [window], 0, profiles=profiles)
    await manager.async_tick(now)
    await manager.async_save_plan(
        [entry],
        [window],
        1,
        profiles=profiles,
        cancel_active_profile_entities=[
            {"profile_id": DEFAULT_PROFILE_ID, "entity_id": "light.test"}
        ],
    )
    assert len(manager.data["active"]) == 1
    await manager.async_save_plan(
        [],
        [window],
        2,
        profiles=profiles,
        cancel_active_profile_entities=[{"profile_id": other_id, "entity_id": "light.test"}],
    )
    assert not manager.data["active"]
    await manager.async_tick(now + timedelta(minutes=30))
    assert [call.args[1] for call in hass.services.async_call.await_args_list] == ["turn_on"]


async def test_removing_entry_cancels_its_pending_end_without_switching_device(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    window = window_for(now)
    entry = make_entry(now)
    hass.states.async_set("switch.other", "off")
    other = make_entry(now, entity_id="switch.other")
    await manager.async_save_plan([entry, other], [window], 0)
    await manager.async_tick(now)
    assert manager.data["active"]

    with pytest.raises(PlanConflict):
        await manager.async_save_plan([other], [window], 0, ["light.test"])
    assert len(manager.data["active"]) == 2
    await manager.async_save_plan([other], [window], 1, ["light.test"])
    assert [active["entry"]["entity_id"] for active in manager.data["active"].values()] == [
        "switch.other"
    ]
    await manager.async_tick(now + timedelta(minutes=30))
    assert sorted(call.args[:2] for call in hass.services.async_call.await_args_list) == [
        ("light", "turn_on"),
        ("switch", "turn_off"),
        ("switch", "turn_on"),
    ]


async def test_delayed_tick_is_not_replayed(manager, hass, freezer):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    await manager.async_save_plan([make_entry(now)], [window_for(now)], 0)
    freezer.move_to(now + timedelta(minutes=1))
    await manager._async_tick(now)
    hass.services.async_call.assert_not_called()


async def test_action_delayed_past_window_is_not_run(manager, hass, freezer, monkeypatch):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    freezer.move_to(now)
    await manager.async_save_plan(
        [make_entry(now)], [window_for(now, timedelta(0), timedelta(minutes=1))], 0
    )
    save = manager._save

    async def delayed_save(data):
        await save(data)
        if "attempted" in data["executed"].values():
            freezer.move_to(now + timedelta(minutes=1))

    monkeypatch.setattr(manager, "_save", delayed_save)
    await manager.async_tick(now)
    hass.services.async_call.assert_not_called()
    assert not manager.data["enabled"]
    assert list(manager.data["executed"].values()) == ["skipped"]


async def test_startup_recalculates_active_status_without_device_actions(manager, hass, freezer):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    await manager.async_save_plan([make_entry(now)], [window_for(now)], 0)
    await manager.async_set_schedule_enabled(False)
    old = dict(manager.data)
    old["schedule_enabled"] = True
    old["enabled"] = False
    await manager.store.async_save(old)
    freezer.move_to(now + timedelta(minutes=1))
    restored = CasperManager(hass)
    await restored.async_load()
    assert restored.data["enabled"]
    await restored.async_tick(now + timedelta(minutes=1))
    hass.services.async_call.assert_not_called()


async def test_existing_random_variation_is_migrated_to_five_minutes(manager, hass):
    now = dt_util.now()
    old = dict(manager.data)
    old["entries"] = [make_entry(now, jitter=60), make_entry(now, jitter=0)]
    await manager.store.async_save(old)
    restored = CasperManager(hass)
    await restored.async_load()
    assert [entry["jitter"] for entry in restored.data["entries"]] == [5, 0]
    assert [entry["jitter"] for entry in (await restored.store.async_load())["entries"]] == [5, 0]


async def test_preview_and_next_action_respect_activation_window(manager):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(now)
    window = window_for(now, timedelta(minutes=1), timedelta(days=8))
    await manager.async_save_plan([entry], [window], 0)
    assert not manager.preview(now - timedelta(minutes=1))[0]["selected"]
    action = manager.next_device_action(now)
    assert action["time"] == (now + timedelta(days=7)).astimezone(UTC)


async def test_existing_probabilities_are_migrated_without_enabling_zero_percent(manager, hass):
    now = dt_util.now()
    old = dict(manager.data)
    old["entries"] = [make_entry(now, probability=value) for value in (0, 42, 70, 95, 100)]
    await manager.store.async_save(old)
    restored = CasperManager(hass)
    await restored.async_load()
    assert [entry["probability"] for entry in restored.data["entries"]] == [100, 50, 75, 90, 100]
    assert not restored.data["entries"][0]["enabled"]
    assert all(entry["enabled"] for entry in restored.data["entries"][1:])


async def test_last_action_is_persistent_and_linked_to_logbook_context(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(now, end_action="none")
    await manager.async_save_plan([entry], [window_for(now)], 0)
    log_events = []
    hass.bus.async_listen(EVENT_LOGBOOK_ENTRY, log_events.append)
    await manager.async_tick(now)
    await hass.async_block_till_done()
    (event,) = log_events
    assert event.data["name"] == "C.A.S.P.E.R."
    assert event.data["message"] == "ran the scheduled start action (light.turn_on)"
    assert event.data["entity_id"] == "light.test"
    assert event.context.id == hass.services.async_call.await_args.kwargs["context"].id
    assert manager.data["last_action"]["result"] == "success"
    assert manager.data["last_action"]["phase"] == "start"
    assert manager.data["last_action"]["action"] == "light.turn_on"
    last_action = manager.data["last_action"]
    await manager.async_tick(now + timedelta(minutes=30))
    assert manager.data["last_action"] == last_action
    restored = CasperManager(hass)
    await restored.async_load()
    assert restored.data["last_action"] == last_action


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
    await manager.async_save_plan([entry], [window_for(now)], 0)
    restored = CasperManager(hass)
    await restored.async_load()
    assert restored.data["entries"] == [entry]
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
    await manager.async_save_plan([entry], [window_for(now)], 0)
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
    await manager.async_save_plan([make_entry(now)], [window_for(now)], 0)
    await manager.async_tick(now)
    await manager.async_set_schedule_enabled(False)
    await manager.async_tick(now + timedelta(minutes=30))
    await manager.async_set_schedule_enabled(True)
    await manager.async_tick(now + timedelta(minutes=31))
    assert hass.services.async_call.await_count == 1
    assert not manager.data["active"]


async def test_running_interval_keeps_end_when_plan_changes(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    window = window_for(now)
    await manager.async_save_plan([make_entry(now)], [window], 0)
    await manager.async_tick(now)
    await manager.async_save_plan([], [window], 1)
    await manager.async_tick(now + timedelta(minutes=30))
    assert hass.services.async_call.await_args_list[1].args[:2] == ("light", "turn_off")


async def test_overlapping_intervals_do_not_interrupt_each_other(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    await manager.async_save_plan(
        [make_entry(now), make_entry(now + timedelta(minutes=5))], [window_for(now)], 0
    )
    await manager.async_tick(now)
    await manager.async_tick(now + timedelta(minutes=5))
    assert hass.services.async_call.await_count == 1
    assert "overlapping" in manager.data["last_error"]


async def test_failed_start_does_not_run_end_action(manager, hass):
    now = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    await manager.async_save_plan([make_entry(now)], [window_for(now)], 0)
    hass.services.async_call.side_effect = HomeAssistantError("test failure")
    await manager.async_tick(now)
    await manager.async_tick(now + timedelta(minutes=30))
    assert hass.services.async_call.await_count == 1
    assert "test failure" in manager.data["last_error"]
    assert manager.data["last_action"]["result"] == "failed"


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


async def test_activation_status_follows_current_period(manager, hass):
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
    await manager.async_tick(start + timedelta(days=1))
    assert manager.data["enabled"]
    await manager.async_tick(start + timedelta(days=28))
    assert not manager.data["enabled"]
    hass.services.async_call.assert_not_called()


async def test_activation_recovers_after_missed_boundary(manager):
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
    assert manager.data["enabled"]


async def test_schedule_switch_pauses_and_resumes_within_period(manager, hass, freezer):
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
    freezer.move_to(start)
    await manager.async_tick(start)
    assert not manager.data["enabled"]
    await manager.async_set_schedule_enabled(True)
    assert manager.data["enabled"]
    await manager.async_tick(start + timedelta(days=21))
    assert not manager.data["enabled"]
    hass.services.async_call.assert_not_called()


async def test_existing_plan_gains_schedule_without_trusting_stale_status(manager, hass):
    old = dict(manager.data)
    old.pop("schedule_enabled")
    old["enabled"] = True
    await manager.store.async_save(old)
    restored = CasperManager(hass)
    await restored.async_load()
    assert restored.data["schedule_enabled"] is True
    assert restored.data["enabled"] is False
    assert (await restored.store.async_load())["schedule_enabled"] is True


async def test_next_planned_device_action_accounts_for_active_repetitions(manager):
    start = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(start, duration=8 * 1440)
    excluded = make_entry(start + timedelta(minutes=10), probability=0)
    await manager.async_save_plan([entry, excluded], [window_for(start)], 0)
    assert manager.next_device_action(start - timedelta(minutes=1))["time"] == start.astimezone(UTC)
    await manager.async_tick(start)
    assert manager.next_device_action(start + timedelta(days=2)) is None
    result = manager.next_device_action(start + timedelta(days=9))
    assert result["phase"] == "start"
    assert result["time"] == (start + timedelta(days=14)).astimezone(UTC)


async def test_next_planned_device_action_shows_active_end_and_no_action(manager):
    start = dt_util.now().replace(hour=5, minute=30, second=0, microsecond=0)
    entry = make_entry(start)
    await manager.async_save_plan([entry], [window_for(start)], 0)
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
    window = window_for(start)
    await manager.async_save_plan([entry], [window], 0)
    await manager.async_tick(start)
    for week in range(1, 5):
        await manager.async_tick(start + timedelta(weeks=week))
    assert hass.services.async_call.await_count == 1
    active = next(iter(manager.data["active"].values()))
    assert datetime.fromisoformat(active["end"]) == (start + timedelta(weeks=8)).astimezone(UTC)
    await manager.async_save_plan([], [window], 1)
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
