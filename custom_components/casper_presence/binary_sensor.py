"""Read-only simulation status."""

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .entity import CasperEntity
from .manager import CasperManager


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([CasperStatus(entry, hass.data[DOMAIN]["manager"])])


class CasperStatus(CasperEntity, BinarySensorEntity):
    """Expose whether the simulation is inside an enabled activation period."""

    _attr_name = None
    _attr_icon = "mdi:home-clock-outline"
    _attr_extra_state_attributes = {"casper_control": True}

    def __init__(self, entry: ConfigEntry, manager: CasperManager) -> None:
        super().__init__(entry, manager)

    @property
    def is_on(self) -> bool:
        return self.manager.data["enabled"]
