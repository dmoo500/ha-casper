"""Integration tests against an isolated Home Assistant."""

import json
from datetime import datetime, timedelta
from pathlib import Path
from uuid import uuid4

import pytest
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_recorder_block_till_done,
)

from custom_components.casper_presence.history import async_learn, period_days
from custom_components.casper_presence.model import DEFAULT_PROFILE_ID, control_time


@pytest.fixture
def hass_config_dir(hass_tmp_config_dir):
    """Make only CASPER available to the isolated HA test instance."""
    root = Path(hass_tmp_config_dir)
    target = Path(__file__).parent.parent / "custom_components" / "casper_presence"
    (root / "custom_components" / "casper_presence").symlink_to(target, target_is_directory=True)
    return str(root)


async def test_last_action_and_error_entities(
    recorder_mock, enable_custom_integrations, hass, monkeypatch, hass_config_dir
):
    import custom_components

    monkeypatch.setattr(
        custom_components, "__path__", [str(Path(hass.config.config_dir) / "custom_components")]
    )
    entry = MockConfigEntry(domain="casper_presence", title="CASPER", unique_id="casper_presence")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    action_entity = "sensor.casper_last_device_action"
    error_entity = "sensor.casper_last_recorded_error"
    assert hass.states.get(action_entity).state == "unknown"
    assert hass.states.get(error_entity).state == "none"

    manager = hass.data["casper_presence"]["manager"]
    action = {
        "time": "2026-01-02T03:04:05+00:00",
        "entity_id": "light.test",
        "phase": "start",
        "result": "success",
        "action": "light.turn_on",
    }
    message = "light.test: " + "error " * 60
    await manager._save(manager.data | {"last_action": action, "last_error": message})
    await hass.async_block_till_done()
    state = hass.states.get(action_entity)
    assert state.state == action["time"]
    assert {key: state.attributes[key] for key in ("entity_id", "phase", "result", "action")} == {
        key: action[key] for key in ("entity_id", "phase", "result", "action")
    }
    state = hass.states.get(error_entity)
    assert state.state == "recorded"
    assert state.attributes["message"] == message

    failed = {key: value for key, value in action.items() if key != "action"} | {"result": "failed"}
    await manager._save(manager.data | {"last_action": failed})
    await hass.async_block_till_done()
    state = hass.states.get(action_entity)
    assert state.attributes["result"] == "failed"
    assert "action" not in state.attributes

    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(action_entity).state == action["time"]
    assert hass.states.get(error_entity).attributes["message"] == message


async def test_setup_switch_and_websocket(
    recorder_mock,
    enable_custom_integrations,
    hass,
    hass_ws_client,
    hass_read_only_access_token,
    hass_client_no_auth,
    monkeypatch,
    freezer,
):
    import custom_components

    monkeypatch.setattr(
        custom_components, "__path__", [str(Path(hass.config.config_dir) / "custom_components")]
    )
    entry = MockConfigEntry(domain="casper_presence", title="CASPER", unique_id="casper_presence")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.data["frontend_panels"]["casper"].sidebar_title == "C.A.S.P.E.R."
    assert hass.states.get("binary_sensor.casper").state == "off"
    assert hass.states.get("switch.casper") is None
    assert hass.states.get("switch.casper_schedule").state == "on"
    assert hass.states.get("calendar.casper_activation_periods") is not None
    assert hass.states.get("sensor.casper_next_activation").state == "unknown"
    assert hass.states.get("sensor.casper_next_deactivation").state == "unknown"
    assert hass.states.get("sensor.casper_next_planned_device_action").state == "unknown"
    http = await hass_client_no_auth()
    response = await http.get("/casper_presence_static/icon.png")
    assert response.status == 200
    assert response.content_type == "image/png"

    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "casper_presence/get"})
    response = await client.receive_json()
    assert response["success"]
    assert response["result"]["enabled"] is False
    assert response["result"]["entries"] == []

    preview_client = await hass_ws_client(hass)
    await preview_client.send_json({"id": 1, "type": "casper_presence/get", "preview_days": 30})
    assert (await preview_client.receive_json())["success"]
    await preview_client.send_json({"id": 2, "type": "casper_presence/get", "preview_days": 31})
    assert not (await preview_client.receive_json())["success"]

    await client.send_json({"id": 2, "type": "casper_presence/set_enabled", "enabled": True})
    response = await client.receive_json()
    assert not response["success"]

    await client.send_json({"id": 3, "type": "casper_presence/get"})
    response = await client.receive_json()
    assert response["result"]["enabled"] is False

    readonly = await hass_ws_client(hass, hass_read_only_access_token)
    await readonly.send_json({"id": 1, "type": "casper_presence/get"})
    assert not (await readonly.receive_json())["success"]
    await readonly.send_json(
        {"id": 2, "type": "casper_presence/set_schedule_enabled", "enabled": False}
    )
    assert not (await readonly.receive_json())["success"]

    await client.send_json(
        {"id": 4, "type": "casper_presence/set_schedule_enabled", "enabled": False}
    )
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert hass.states.get("switch.casper_schedule").state == "off"

    await hass.async_start()
    hass.states.async_set("light.recorded", "off")
    await hass.async_block_till_done()
    await async_recorder_block_till_done(hass)
    freezer.move_to(dt_util.utcnow() + timedelta(seconds=1))
    await client.send_json(
        {"id": 5, "type": "casper_presence/learn", "entity_id": "light.recorded", "days": 7}
    )
    response = await client.receive_json()
    assert response["success"]
    assert response["result"]["entity_id"] == "light.recorded"
    assert response["result"]["proposals"] == []
    diagnostics = response["result"]["diagnostics"]
    assert diagnostics["format"] == 1
    assert len(diagnostics["days"]) == 7
    assert "entity_id" not in diagnostics
    period_client = await hass_ws_client(hass)
    await period_client.send_json(
        {
            "id": 1,
            "type": "casper_presence/learn",
            "entity_id": "light.recorded",
            "period": {"amount": 1, "unit": "months"},
        }
    )
    response = await period_client.receive_json()
    assert response["success"]
    assert len(response["result"]["diagnostics"]["days"]) == period_days(
        dt_util.now().date(), 1, "months"
    )
    await period_client.send_json(
        {
            "id": 2,
            "type": "casper_presence/learn",
            "entity_id": "light.recorded",
            "period": {"amount": 25, "unit": "months"},
        }
    )
    assert not (await period_client.receive_json())["success"]
    await period_client.send_json(
        {"id": 3, "type": "casper_presence/learn", "entity_id": "light.recorded"}
    )
    assert not (await period_client.receive_json())["success"]
    await period_client.send_json(
        {
            "id": 4,
            "type": "casper_presence/learn",
            "entity_id": "light.recorded",
            "period": {"amount": 24, "unit": "months"},
        }
    )
    response = await period_client.receive_json()
    assert response["success"]
    assert len(response["result"]["diagnostics"]["days"]) == period_days(
        dt_util.now().date(), 24, "months"
    )
    from custom_components.casper_presence import api

    calls = []

    async def fake_learn(_hass, entity_id, amount, unit="days", cover_start="open"):
        calls.append((entity_id, amount, unit, cover_start))
        return {"proposals": []}

    monkeypatch.setattr(api, "async_learn", fake_learn)
    await period_client.send_json(
        {
            "id": 5,
            "type": "casper_presence/learn",
            "entity_id": "cover.blind",
            "period": {"amount": 1, "unit": "weeks"},
            "cover_start": "close",
        }
    )
    assert (await period_client.receive_json())["success"]
    assert calls == [("cover.blind", 1, "weeks", "close")]
    await period_client.send_json(
        {
            "id": 6,
            "type": "casper_presence/learn",
            "entity_id": "cover.blind",
            "days": 7,
            "cover_start": "invalid",
        }
    )
    assert not (await period_client.receive_json())["success"]
    assert len(calls) == 1

    start_local = (dt_util.now() + timedelta(days=30)).replace(
        hour=12, minute=0, second=0, microsecond=0
    )
    end_local = start_local + timedelta(days=28)
    window = {
        "id": str(uuid4()),
        "start": start_local.strftime("%Y-%m-%dT%H:%M"),
        "end": end_local.strftime("%Y-%m-%dT%H:%M"),
        "enabled": True,
    }
    disabled_window = window | {
        "id": str(uuid4()),
        "start": (end_local + timedelta(days=1)).strftime("%Y-%m-%dT%H:%M"),
        "end": (end_local + timedelta(days=2)).strftime("%Y-%m-%dT%H:%M"),
        "enabled": False,
    }
    await period_client.send_json(
        {
            "id": 7,
            "type": "casper_presence/save",
            "revision": 0,
            "entries": [],
            "windows": [],
            "cancel_active_entities": ["script.not_a_device"],
        }
    )
    assert not (await period_client.receive_json())["success"]
    await client.send_json(
        {
            "id": 6,
            "type": "casper_presence/save",
            "revision": 0,
            "entries": [],
            "windows": [window, disabled_window],
            "cancel_active_entities": ["light.recorded"],
        }
    )
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    events = await hass.services.async_call(
        "calendar",
        "get_events",
        {
            "entity_id": "calendar.casper_activation_periods",
            "start_date_time": (start_local - timedelta(days=1)).isoformat(),
            "end_date_time": (end_local + timedelta(days=3)).isoformat(),
        },
        blocking=True,
        return_response=True,
    )
    (event,) = events["calendar.casper_activation_periods"]["events"]
    assert event["summary"] == "CASPER"
    assert datetime.fromisoformat(event["start"]) == control_time(
        window["start"], dt_util.get_default_time_zone()
    )
    assert datetime.fromisoformat(event["end"]) == control_time(
        window["end"], dt_util.get_default_time_zone()
    )
    start = control_time(window["start"], dt_util.get_default_time_zone())
    outside = await hass.services.async_call(
        "calendar",
        "get_events",
        {
            "entity_id": "calendar.casper_activation_periods",
            "start_date_time": (start - timedelta(hours=1)).isoformat(),
            "end_date_time": start.isoformat(),
        },
        blocking=True,
        return_response=True,
    )
    assert outside["calendar.casper_activation_periods"]["events"] == []
    assert hass.states.get("sensor.casper_next_activation").state != "unknown"
    assert hass.states.get("sensor.casper_next_deactivation").state != "unknown"
    assert hass.states.get("calendar.casper_activation_periods").state == "off"
    freezer.move_to(start)
    await hass.data["casper_presence"]["manager"].async_tick(start)
    await hass.async_block_till_done()
    assert hass.states.get("calendar.casper_activation_periods").state == "on"
    assert hass.states.get("sensor.casper_next_activation").state == "unknown"
    assert hass.states.get("binary_sensor.casper").state == "off"
    end = control_time(window["end"], dt_util.get_default_time_zone())
    freezer.move_to(end)
    await hass.data["casper_presence"]["manager"].async_tick(end)
    await hass.async_block_till_done()
    assert hass.states.get("calendar.casper_activation_periods").state == "off"
    assert hass.states.get("sensor.casper_next_deactivation").state == "unknown"
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await client.send_json({"id": 7, "type": "casper_presence/get"})
    response = await client.receive_json()
    assert response["result"]["enabled"] is False
    assert response["result"]["schedule_enabled"] is False
    assert response["result"]["windows"] == [window, disabled_window]
    profile_id = str(uuid4())
    profiles = [
        {"id": DEFAULT_PROFILE_ID, "name": "Standard"},
        {"id": profile_id, "name": "Holiday"},
    ]
    assigned = window | {"profile_id": profile_id}
    await client.send_json(
        {
            "id": 8,
            "type": "casper_presence/save",
            "revision": response["result"]["revision"],
            "entries": [],
            "windows": [assigned, disabled_window],
            "profiles": profiles,
            "cancel_active_profile_entities": [
                {"profile_id": profile_id, "entity_id": "light.recorded"}
            ],
        }
    )
    saved = await client.receive_json()
    assert saved["success"]
    await client.send_json(
        {
            "id": 9,
            "type": "casper_presence/save",
            "revision": saved["result"]["revision"],
            "entries": [],
            "windows": [assigned],
            "profiles": profiles[:1],
        }
    )
    assert not (await client.receive_json())["success"]
    await client.send_json({"id": 10, "type": "casper_presence/get"})
    assert (await client.receive_json())["result"]["profiles"] == profiles
    assert await hass.config_entries.async_unload(entry.entry_id)


async def test_history_suggestions_from_recorded_light_states(recorder_mock, hass, freezer):
    await hass.async_start()
    initial = dt_util.now()
    hass.states.async_set("light.recorded", "off")
    hass.states.async_set("cover.recorded", "open")
    await hass.async_block_till_done()
    await async_recorder_block_till_done(hass)
    for day in range(1, 8):
        on = (initial + timedelta(days=day)).replace(hour=18, minute=0, second=0, microsecond=0)
        if day == 3:
            freezer.move_to(on - timedelta(hours=8))
            hass.states.async_set("light.recorded", "unknown")
            await hass.async_block_till_done()
            await async_recorder_block_till_done(hass)
            freezer.move_to(on - timedelta(hours=7))
            hass.states.async_set("light.recorded", "off")
            await hass.async_block_till_done()
            await async_recorder_block_till_done(hass)
        freezer.move_to(on)
        hass.states.async_set("light.recorded", "on")
        hass.states.async_set("cover.recorded", "closed")
        await hass.async_block_till_done()
        await async_recorder_block_till_done(hass)
        freezer.move_to(on + timedelta(hours=1))
        hass.states.async_set("light.recorded", "off")
        hass.states.async_set("cover.recorded", "open")
        await hass.async_block_till_done()
        await async_recorder_block_till_done(hass)
    freezer.move_to((initial + timedelta(days=8)).replace(hour=12, minute=0))
    result = await async_learn(hass, "light.recorded", 7)
    assert result["usable_days"] == 6
    assert result["partial_days"] == 1
    assert len(result["proposals"]) == 7
    assert all(item["start"] == 18 * 60 and item["duration"] == 60 for item in result["proposals"])
    cover_result = await async_learn(hass, "cover.recorded", 7, "days", "close")
    assert len(cover_result["proposals"]) == 7
    assert all(
        item["start"] == 18 * 60 and item["duration"] == 60 and item["cover_start"] == "close"
        for item in cover_result["proposals"]
    )


def test_panel_translations_match_source():
    root = Path(__file__).parent.parent / "custom_components" / "casper_presence"
    source = json.loads((root / "strings.json").read_text())["config_panel"]
    english = json.loads((root / "translations" / "en.json").read_text())["config_panel"]
    german = json.loads((root / "translations" / "de.json").read_text())["config_panel"]
    assert source == english
    assert source.keys() == german.keys()
    assert source["days"].keys() == german["days"].keys()
