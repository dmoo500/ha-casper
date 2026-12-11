"""CASPER presence simulation."""

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.typing import ConfigType

from . import api
from .const import DOMAIN, PANEL_PATH
from .manager import CasperManager

PLATFORMS = [Platform.BINARY_SENSOR, Platform.SWITCH, Platform.CALENDAR, Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the shared frontend assets and API."""
    hass.data.setdefault(DOMAIN, {})
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                f"/{DOMAIN}_static",
                str(Path(__file__).parent / "frontend"),
                cache_headers=False,
            )
        ]
    )
    api.async_register(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Load the plan and register the switch and panel."""
    manager = CasperManager(hass)
    await manager.async_load()
    hass.data[DOMAIN]["manager"] = manager
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name="casper-panel",
        sidebar_title="C.A.S.P.E.R.",
        sidebar_icon="mdi:home-clock-outline",
        module_url=f"/{DOMAIN}_static/casper-panel.js",
        require_admin=True,
    )
    entry.async_on_unload(async_track_time_change(hass, manager.async_tick, second=0))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Remove the UI and stop scheduling."""
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    frontend.async_remove_panel(hass, PANEL_PATH)
    hass.data[DOMAIN].pop("manager", None)
    return True
