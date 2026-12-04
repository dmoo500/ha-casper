"""Shared CASPER entity registration."""

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import Entity

from .const import DOMAIN
from .manager import SIGNAL_TIME, SIGNAL_UPDATE, CasperManager


class CasperEntity(Entity):
    """An entity backed by the local CASPER plan."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _track_time = False

    def __init__(self, entry: ConfigEntry, manager: CasperManager, suffix: str = "") -> None:
        self.manager = manager
        self._attr_unique_id = f"{entry.entry_id}_{suffix}" if suffix else entry.entry_id
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, entry.entry_id)}, name="CASPER")

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_UPDATE, self._changed))
        if self._track_time:
            self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_TIME, self._changed))

    @callback
    def _changed(self) -> None:
        self.async_write_ha_state()
