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
    async_add_entities([CasperScheduleSwitch(entry, manager)])


class CasperScheduleSwitch(CasperEntity, SwitchEntity):
    """Pause or enable the scheduled simulation."""

    _attr_translation_key = "schedule"
    _attr_icon = "mdi:calendar-clock"
    _attr_extra_state_attributes = {"casper_control": True}

    def __init__(self, entry: ConfigEntry, manager: CasperManager) -> None:
        super().__init__(entry, manager, "schedule")

    @property
    def suggested_object_id(self) -> str:
        """Preserve the default entity ID after renaming the switch."""
        return "schedule"

    @property
    def is_on(self) -> bool:
        return self.manager.data["schedule_enabled"]

    async def async_turn_on(self, **kwargs) -> None:
        await self.manager.async_set_schedule_enabled(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.manager.async_set_schedule_enabled(False)
