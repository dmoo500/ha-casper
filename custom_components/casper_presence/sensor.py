"""Planned CASPER timestamps."""

from datetime import datetime
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .entity import CasperEntity
from .manager import CasperManager


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    manager = hass.data[DOMAIN]["manager"]
    async_add_entities(
        [
            CasperBoundarySensor(entry, manager, "next_activation", 0),
            CasperBoundarySensor(entry, manager, "next_deactivation", 1),
            CasperDeviceActionSensor(entry, manager),
        ]
    )


class CasperBoundarySensor(CasperEntity, SensorEntity):
    """Expose the next scheduled activation or deactivation."""

    _attr_device_class = SensorDeviceClass.TIMESTAMP
    _track_time = True

    def __init__(self, entry: ConfigEntry, manager: CasperManager, key: str, index: int) -> None:
        super().__init__(entry, manager, key)
        self._attr_translation_key = key
        self._index = index

    @property
    def native_value(self) -> datetime | None:
        now = dt_util.utcnow()
        return next(
            (
                boundary
                for start, end, _ in self.manager.activation_periods()
                if (boundary := start if self._index == 0 else end) > now
            ),
            None,
        )


class CasperDeviceActionSensor(CasperEntity, SensorEntity):
    """Expose the next selected planned device action within seven days."""

    _attr_device_class = SensorDeviceClass.TIMESTAMP
    _attr_translation_key = "next_device_action"
    _track_time = True

    def __init__(self, entry: ConfigEntry, manager: CasperManager) -> None:
        super().__init__(entry, manager, "next_device_action")
        self._action: dict[str, Any] | None = None
        self._refresh()

    def _refresh(self) -> None:
        self._action = self.manager.next_device_action(dt_util.utcnow())

    @callback
    def _changed(self) -> None:
        self._refresh()
        super()._changed()

    @property
    def native_value(self) -> datetime | None:
        return self._action["time"] if self._action else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        if not self._action:
            return {}
        return {key: self._action[key] for key in ("entity_id", "entry_id", "phase")}
