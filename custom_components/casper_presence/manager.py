"""Persist and execute CASPER plans."""

import asyncio
import logging
from copy import deepcopy
from datetime import UTC, datetime, timedelta
from uuid import uuid4

import voluptuous as vol
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN, STORAGE_KEY, STORAGE_VERSION
from .model import control_time, validate_plan
from .schedule import occurrence

_LOGGER = logging.getLogger(__name__)
SIGNAL_UPDATE = f"{DOMAIN}_updated"
SIGNAL_TIME = f"{DOMAIN}_time"
EVENT_ENTRY = f"{DOMAIN}_entry"


class PlanConflict(HomeAssistantError):
    """The plan changed since it was opened."""


class CasperManager:
    """Keep the plan and execute due events once."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.store = Store(hass, STORAGE_VERSION, STORAGE_KEY, private=True, atomic_writes=True)
        self.lock = asyncio.Lock()
        self.data: dict = {}

    async def async_load(self) -> None:
        """Load the plan or create an inactive one."""
        loaded = await self.store.async_load()
        if loaded is None:
            loaded = {
                "enabled": False,
                "schedule_enabled": True,
                "entries": [],
                "windows": [],
                "revision": 0,
                "seed": uuid4().hex,
                "executed": {},
                "active": {},
                "last_error": None,
            }
            await self.store.async_save(loaded)
        elif "schedule_enabled" not in loaded:
            loaded["schedule_enabled"] = True
            await self.store.async_save(loaded)
        validate_plan(loaded["entries"], loaded["windows"])
        self.data = loaded

    async def _save(self, data: dict) -> None:
        await self.store.async_save(data)
        self.data = data
        async_dispatcher_send(self.hass, SIGNAL_UPDATE)

    async def async_set_enabled(self, enabled: bool) -> None:
        """Change the master switch without altering any device."""
        async with self.lock:
            data = deepcopy(self.data)
            data["enabled"] = enabled
            await self._save(data)

    async def async_set_schedule_enabled(self, enabled: bool) -> None:
        """Enable or disable scheduled master-switch changes."""
        async with self.lock:
            data = deepcopy(self.data)
            data["schedule_enabled"] = enabled
            await self._save(data)

    async def async_save_plan(self, entries: list, windows: list, revision: int) -> None:
        """Validate and atomically replace a plan if it is still current."""
        entries, windows = validate_plan(entries, windows)
        for item in entries:
            state = self.hass.states.get(item["entity_id"])
            if state is not None and state.attributes.get("casper_control") is True:
                raise vol.Invalid("C.A.S.P.E.R. cannot control its own master switch")
        async with self.lock:
            if revision != self.data["revision"]:
                raise PlanConflict("Plan changed; reload before saving")
            data = deepcopy(self.data)
            data.update(entries=entries, windows=windows, revision=revision + 1)
            await self._save(data)

    def activation_periods(self) -> list[tuple[datetime, datetime, str]]:
        """Return enabled activation periods in chronological order."""
        zone = dt_util.get_default_time_zone()
        return sorted(
            (
                control_time(window["start"], zone),
                control_time(window["end"], zone),
                window["id"],
            )
            for window in self.data["windows"]
            if window["enabled"]
        )

    def next_device_action(self, now: datetime) -> dict | None:
        """Find the next selected device action within the next seven days."""
        local_now = dt_util.as_local(now)
        zone = local_now.tzinfo
        assert zone is not None
        current = now.astimezone(UTC)
        limit = current + timedelta(days=7)
        occurrences = []
        for entry in self.data["entries"]:
            first = local_now.date() - timedelta(days=1)
            day = first + timedelta(days=(entry["day"] - first.weekday()) % 7)
            while day <= local_now.date() + timedelta(days=8):
                item = occurrence(entry, day, zone, self.data["seed"])
                if item and item.selected and current < item.start.astimezone(UTC) <= limit:
                    occurrences.append((item.start.astimezone(UTC), entry, item))
                day += timedelta(days=7)
        occurrences.sort(key=lambda item: (item[0], item[1]["id"]))

        active = {
            item["entry"]["id"]: {
                "end": datetime.fromisoformat(item["end"]).astimezone(UTC),
                "entry": item["entry"],
            }
            for item in self.data["active"].values()
        }
        candidates = []
        for start, entry, item in occurrences:
            running = active.get(entry["id"])
            if running and start <= running["end"]:
                running["end"] = max(running["end"], item.end.astimezone(UTC))
                continue
            candidates.append(
                {
                    "time": start,
                    "entity_id": entry["entity_id"],
                    "entry_id": entry["id"],
                    "phase": "start",
                }
            )
        for item in active.values():
            if current < item["end"] <= limit and item["entry"]["end_action"] != "none":
                candidates.append(
                    {
                        "time": item["end"],
                        "entity_id": item["entry"]["entity_id"],
                        "entry_id": item["entry"]["id"],
                        "phase": "end",
                    }
                )
        if not candidates:
            return None
        return min(candidates, key=lambda item: (item["time"], item["entry_id"]))

    def preview(self, now: datetime) -> list[dict]:
        """Generate the next seven days, including excluded random events."""
        local_now = dt_util.as_local(now)
        zone = local_now.tzinfo
        assert zone is not None
        result = []
        for entry in self.data["entries"]:
            first = local_now.date() - timedelta(days=(entry["duration"] + 1439) // 1440 + 1)
            day = first + timedelta(days=(entry["day"] - first.weekday()) % 7)
            while day <= local_now.date() + timedelta(days=7):
                item = occurrence(entry, day, zone, self.data["seed"])
                if item and item.end >= local_now and item.start < local_now + timedelta(days=7):
                    result.append(
                        {
                            "entry_id": item.entry_id,
                            "entity_id": entry["entity_id"],
                            "source_date": day.isoformat(),
                            "start": item.start.isoformat(),
                            "end": item.end.isoformat(),
                            "selected": item.selected,
                        }
                    )
                day += timedelta(days=7)
        return sorted(result, key=lambda item: item["start"])

    async def async_tick(self, now: datetime) -> None:
        """Execute only events due in this minute; never replay missed events."""
        try:
            await self._async_tick(now)
        finally:
            async_dispatcher_send(self.hass, SIGNAL_TIME)

    async def _async_tick(self, now: datetime) -> None:
        minute = now.astimezone(UTC).replace(second=0, microsecond=0)
        local_now = dt_util.as_local(now)
        zone = local_now.tzinfo
        assert zone is not None
        async with self.lock:
            control_events = []
            for window in self.data["windows"] if self.data["schedule_enabled"] else []:
                if not window["enabled"]:
                    continue
                for enabled, field in ((True, "start"), (False, "end")):
                    value = window[field]
                    if control_time(value, zone) == minute:
                        control_events.append((enabled, window["id"], value))
            for enabled, window_id, value in sorted(control_events):
                key = f"window:{window_id}:{value[:10]}:{value[11:]}:{enabled}"
                if key not in self.data["executed"]:
                    data = deepcopy(self.data)
                    data["enabled"] = enabled
                    data["executed"][key] = "done"
                    await self._save(data)

            due = []
            if self.data["enabled"]:
                for offset in (-2, -1, 0, 1):
                    day = local_now.date() + timedelta(days=offset)
                    for entry in self.data["entries"]:
                        item = occurrence(entry, day, zone, self.data["seed"])
                        if item and item.selected and item.start.astimezone(UTC) == minute:
                            due.append((entry, item))
                due.sort(key=lambda value: value[0]["id"])

            remaining = []
            for entry, item in due:
                active = next(
                    (
                        active
                        for active in self.data["active"].values()
                        if active["entry"]["id"] == entry["id"]
                        and datetime.fromisoformat(active["end"]).astimezone(UTC) >= minute
                    ),
                    None,
                )
                if active is None:
                    remaining.append((entry, item))
                    continue
                key = f"entry:{entry['id']}:{item.source_date.isoformat()}:start"
                if key not in self.data["executed"]:
                    data = deepcopy(self.data)
                    active_key = f"{active['entry']['id']}:{active['date']}"
                    if item.end.astimezone(UTC) > datetime.fromisoformat(active["end"]):
                        data["active"][active_key]["end"] = item.end.astimezone(UTC).isoformat()
                    data["executed"][key] = "success"
                    await self._save(data)

            for key, active in list(self.data["active"].items()):
                end = datetime.fromisoformat(active["end"]).astimezone(UTC)
                if end < minute or (end == minute and not self.data["enabled"]):
                    data = deepcopy(self.data)
                    data["active"].pop(key)
                    await self._save(data)
                elif end == minute:
                    await self._execute(active["entry"], active["date"], False, end)

            if not self.data["enabled"]:
                return

            for entry, item in remaining:
                if any(
                    active["entry"]["entity_id"] == entry["entity_id"]
                    for active in self.data["active"].values()
                ):
                    data = deepcopy(self.data)
                    data["last_error"] = f"{entry['entity_id']}: overlapping scheduled intervals"
                    await self._save(data)
                    _LOGGER.warning(
                        "CASPER skipped overlapping interval for %s", entry["entity_id"]
                    )
                    continue
                await self._execute(entry, item.source_date.isoformat(), True, item.end)

    async def _execute(self, entry: dict, day: str, starting: bool, end: datetime) -> None:
        key = f"entry:{entry['id']}:{day}:{'start' if starting else 'end'}"
        start_key = f"entry:{entry['id']}:{day}:start"
        active_key = f"{entry['id']}:{day}"
        if key in self.data["executed"]:
            return
        if not starting and self.data["executed"].get(start_key) != "success":
            return
        data = deepcopy(self.data)
        data["executed"][key] = "attempted"
        cutoff = (dt_util.now().date() - timedelta(days=9)).isoformat()
        active_starts = {
            f"entry:{active['entry']['id']}:{active['date']}:start"
            for active in data["active"].values()
        }
        data["executed"] = {
            k: v
            for k, v in data["executed"].items()
            if k in active_starts or k.split(":")[2] >= cutoff
        }
        await self._save(data)
        try:
            await self._call_action(entry, starting)
        except HomeAssistantError as err:
            _LOGGER.error("CASPER could not run %s for %s: %s", key, entry["entity_id"], err)
            data = deepcopy(self.data)
            data["executed"][key] = "failed"
            data["last_error"] = f"{entry['entity_id']}: {err}"
            if not starting:
                data["active"].pop(active_key, None)
            await self._save(data)
            return
        data = deepcopy(self.data)
        data["executed"][key] = "success"
        if starting:
            data["active"][active_key] = {
                "entry": entry,
                "date": day,
                "end": end.astimezone(UTC).isoformat(),
            }
        else:
            data["active"].pop(active_key, None)
        await self._save(data)
        self.hass.bus.async_fire(
            EVENT_ENTRY,
            {
                "entry_id": entry["id"],
                "entity_id": entry["entity_id"],
                "phase": "start" if starting else "end",
                "source_date": day,
            },
        )

    async def _call_action(self, entry: dict, starting: bool) -> None:
        entity_id = entry["entity_id"]
        state = self.hass.states.get(entity_id)
        if state is None or state.state in {"unknown", "unavailable"}:
            raise HomeAssistantError(f"{entity_id} is unavailable")
        domain = entity_id.split(".", 1)[0]
        if starting and entry["mode"] == "media":
            await self.hass.services.async_call(
                "media_player",
                "play_media",
                {
                    "entity_id": entity_id,
                    "media_content_id": entry["media_id"],
                    "media_content_type": entry["media_type"],
                },
                blocking=True,
            )
        elif starting and entry["mode"] == "script":
            script = entry["script"]
            if self.hass.states.get(script) is None:
                raise HomeAssistantError(f"{script} does not exist")
            await self.hass.services.async_call(
                "script", "turn_on", {"entity_id": script}, blocking=True
            )
        elif not starting and entry["end_action"] == "none":
            return
        elif not starting and entry["end_action"] == "stop":
            await self.hass.services.async_call(
                "media_player", "media_stop", {"entity_id": entity_id}, blocking=True
            )
        else:
            if domain == "cover":
                open_at_start = (
                    entry["mode"] != "power" or entry.get("cover_start", "open") == "open"
                )
                action = "open_cover" if starting == open_at_start else "close_cover"
            else:
                action = "turn_on" if starting else "turn_off"
            await self.hass.services.async_call(
                domain, action, {"entity_id": entity_id}, blocking=True
            )
