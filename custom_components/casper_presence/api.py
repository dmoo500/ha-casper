"""Authenticated admin WebSocket API for the CASPER panel."""

from datetime import UTC, datetime

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError

from .const import DOMAIN
from .history import async_learn
from .manager import PlanConflict
from .model import _entity


@callback
def async_register(hass: HomeAssistant) -> None:
    for command in (get_plan, save_plan, set_enabled, set_schedule_enabled, learn):
        websocket_api.async_register_command(hass, command)


def _manager(hass: HomeAssistant):
    manager = hass.data[DOMAIN].get("manager")
    if manager is None:
        raise HomeAssistantError("C.A.S.P.E.R. is not configured")
    return manager


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/get"})
@websocket_api.require_admin
@websocket_api.async_response
async def get_plan(hass, connection, msg):
    try:
        manager = _manager(hass)
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "not_ready", str(err))
        return
    data = manager.data
    connection.send_result(
        msg["id"],
        {
            "enabled": data["enabled"],
            "schedule_enabled": data["schedule_enabled"],
            "entries": data["entries"],
            "windows": data["windows"],
            "revision": data["revision"],
            "last_error": data["last_error"],
            "preview": manager.preview(datetime.now(UTC)),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/save",
        vol.Required("revision"): int,
        vol.Required("entries"): list,
        vol.Required("windows"): list,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def save_plan(hass, connection, msg):
    try:
        manager = _manager(hass)
        await manager.async_save_plan(msg["entries"], msg["windows"], msg["revision"])
    except (vol.Invalid, PlanConflict, HomeAssistantError) as err:
        connection.send_error(msg["id"], "invalid_plan", str(err))
        return
    connection.send_result(msg["id"], {"revision": manager.data["revision"]})


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/set_enabled", vol.Required("enabled"): bool}
)
@websocket_api.require_admin
@websocket_api.async_response
async def set_enabled(hass, connection, msg):
    try:
        await _manager(hass).async_set_enabled(msg["enabled"])
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "not_ready", str(err))
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/set_schedule_enabled", vol.Required("enabled"): bool}
)
@websocket_api.require_admin
@websocket_api.async_response
async def set_schedule_enabled(hass, connection, msg):
    try:
        await _manager(hass).async_set_schedule_enabled(msg["enabled"])
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "not_ready", str(err))
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/learn",
        vol.Required("entity_id"): _entity,
        vol.Optional("cover_start", default="open"): vol.In(["open", "close"]),
        vol.Exclusive("days", "history_period"): vol.All(int, vol.Range(min=1, max=731)),
        vol.Exclusive("period", "history_period"): {
            vol.Required("amount"): vol.All(int, vol.Range(min=1, max=731)),
            vol.Required("unit"): vol.In(["days", "weeks", "months"]),
        },
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def learn(hass, connection, msg):
    try:
        _manager(hass)
        if "period" in msg:
            result = await async_learn(
                hass,
                msg["entity_id"],
                msg["period"]["amount"],
                msg["period"]["unit"],
                msg["cover_start"],
            )
        elif "days" in msg:
            result = await async_learn(
                hass, msg["entity_id"], msg["days"], "days", msg["cover_start"]
            )
        else:
            raise HomeAssistantError("A history period is required")
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "history_error", str(err))
        return
    connection.send_result(msg["id"], result)
