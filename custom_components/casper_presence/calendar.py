"""Read-only activation calendar."""

from datetime import datetime

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .entity import CasperEntity
from .manager import CasperManager


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([CasperCalendar(entry, hass.data[DOMAIN]["manager"])])


class CasperCalendar(CasperEntity, CalendarEntity):
    """Display enabled activation periods without editing them."""

    _attr_translation_key = "activation_periods"
    _track_time = True

    def __init__(self, entry: ConfigEntry, manager: CasperManager) -> None:
        super().__init__(entry, manager, "activation_periods")

    @staticmethod
    def _event(period: tuple[datetime, datetime, str]) -> CalendarEvent:
        start, end, uid = period
        return CalendarEvent(start=start, end=end, summary="CASPER", uid=uid)

    @property
    def event(self) -> CalendarEvent | None:
        now = dt_util.utcnow()
        return next(
            (
                self._event(period)
                for period in self.manager.activation_periods()
                if period[1] > now
            ),
            None,
        )

    async def async_get_events(
        self, hass: HomeAssistant, start_date: datetime, end_date: datetime
    ) -> list[CalendarEvent]:
        return [
            self._event(period)
            for period in self.manager.activation_periods()
            if period[0] < end_date and period[1] > start_date
        ]
