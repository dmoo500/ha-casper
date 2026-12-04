"""Master switch for CASPER."""

from homeassistant.components.switch import SwitchEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .entity import CasperEntity
from .manager import CasperManager


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    manager = hass.data[DOMAIN]["manager"]
    async_add_entities([CasperSwitch(entry, manager), CasperScheduleSwitch(entry, manager)])


class CasperSwitch(CasperEntity, SwitchEntity):
    """Enable or disable the simulation without changing devices."""

    _attr_name = None
    _attr_icon = "mdi:home-clock-outline"
    _attr_extra_state_attributes = {"casper_control": True}

    @property
    def is_on(self) -> bool:
        return self.manager.data["enabled"]

    async def async_turn_on(self, **kwargs) -> None:
        await self.manager.async_set_enabled(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.manager.async_set_enabled(False)


class CasperScheduleSwitch(CasperEntity, SwitchEntity):
    """Control whether activation period boundaries change the master switch."""

    _attr_translation_key = "schedule"
    _attr_icon = "mdi:calendar-clock"
    _attr_extra_state_attributes = {"casper_control": True}

    def __init__(self, entry: ConfigEntry, manager: CasperManager) -> None:
        super().__init__(entry, manager, "schedule")

    @property
    def is_on(self) -> bool:
        return self.manager.data["schedule_enabled"]

    async def async_turn_on(self, **kwargs) -> None:
        await self.manager.async_set_schedule_enabled(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.manager.async_set_schedule_enabled(False)
