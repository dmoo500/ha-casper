"""Persist and execute CASPER plans."""

import asyncio
import logging
from bisect import bisect_right
from collections.abc import Callable
from copy import deepcopy
from datetime import UTC, datetime, timedelta
from uuid import uuid4

import voluptuous as vol
from homeassistant.components.logbook import async_log_entry
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN, STORAGE_KEY, STORAGE_VERSION
from .model import DEFAULT_PROFILE_ID, control_time, validate_plan, validate_profiles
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
        loaded["entries"], loaded["windows"] = validate_plan(loaded["entries"], loaded["windows"])
        if "profiles" not in loaded:
            loaded["profiles"] = [{"id": DEFAULT_PROFILE_ID, "name": "Standard"}]
        loaded["profiles"] = validate_profiles(
            loaded["profiles"], loaded["entries"], loaded["windows"]
        )
        for active in loaded["active"].values():
            if "window_id" not in active:
                date = datetime.fromisoformat(active["date"]).date()
                item = occurrence(
                    active["entry"], date, dt_util.get_default_time_zone(), loaded["seed"]
                )
                window = (
                    self._window_at(loaded | {"schedule_enabled": True}, item.start)
                    if item
                    else None
                )
                active["window_id"] = window["id"] if window else None
        loaded["enabled"] = self._is_active(loaded, dt_util.utcnow())
        await self.store.async_save(loaded)
        self.data = loaded

    async def _save(self, data: dict) -> None:
        await self.store.async_save(data)
        self.data = data
        async_dispatcher_send(self.hass, SIGNAL_UPDATE)

    @staticmethod
    def _window_at(data: dict, now: datetime) -> dict | None:
        if not data["schedule_enabled"]:
            return None
        zone = dt_util.get_default_time_zone()
        return next(
            (
                window
                for window in data["windows"]
                if window["enabled"]
                and control_time(window["start"], zone)
                <= now.astimezone(UTC)
                < control_time(window["end"], zone)
            ),
            None,
        )

    @classmethod
    def _is_active(cls, data: dict, now: datetime) -> bool:
        return cls._window_at(data, now) is not None

    @staticmethod
    def _matches_profile(window: dict | None, entry: dict) -> bool:
        return bool(
            window
            and window.get("profile_id", DEFAULT_PROFILE_ID)
            == entry.get("profile_id", DEFAULT_PROFILE_ID)
        )

    @staticmethod
    def _window_lookup(data: dict) -> Callable[[datetime], dict | None]:
        zone = dt_util.get_default_time_zone()
        periods = sorted(
            (
                control_time(window["start"], zone),
                control_time(window["end"], zone),
                window,
            )
            for window in data["windows"]
            if window["enabled"]
        )
        starts = [period[0] for period in periods]

        def find(now: datetime) -> dict | None:
            index = bisect_right(starts, now.astimezone(UTC)) - 1
            if index >= 0 and now.astimezone(UTC) < periods[index][1]:
                return periods[index][2]
            return None

        return find

    async def async_set_schedule_enabled(self, enabled: bool) -> None:
        """Enable or pause scheduled simulation without changing devices."""
        async with self.lock:
            data = deepcopy(self.data)
            data["schedule_enabled"] = enabled
            data["enabled"] = self._is_active(data, dt_util.utcnow())
            await self._save(data)

    async def async_save_plan(
        self,
        entries: list,
        windows: list,
        revision: int,
        cancel_active_entities: list[str] | None = None,
        profiles: list | None = None,
        cancel_active_profile_entities: list[dict] | None = None,
    ) -> None:
        """Validate and atomically replace a plan if it is still current."""
        entries, windows = validate_plan(entries, windows)
        for item in entries:
            state = self.hass.states.get(item["entity_id"])
            if state is not None and state.attributes.get("casper_control") is True:
                raise vol.Invalid("C.A.S.P.E.R. cannot control its own master switch")
        async with self.lock:
            if revision != self.data["revision"]:
                raise PlanConflict("Plan changed; reload before saving")
            if profiles is None:
                if len(self.data["profiles"]) != 1:
                    raise vol.Invalid("Reload the panel before saving profiles")
                profiles = self.data["profiles"]
            profiles = validate_profiles(profiles, entries, windows)
            data = deepcopy(self.data)
            data.update(entries=entries, windows=windows, profiles=profiles, revision=revision + 1)
            if cancel_active_entities or cancel_active_profile_entities:
                cancelled = set(cancel_active_entities or [])
                cancelled_pairs = {
                    (item["profile_id"], item["entity_id"])
                    for item in (cancel_active_profile_entities or [])
                }
                data["active"] = {
                    key: active
                    for key, active in data["active"].items()
                    if active["entry"]["entity_id"] not in cancelled
                    and (
                        active["entry"].get("profile_id", DEFAULT_PROFILE_ID),
                        active["entry"]["entity_id"],
                    )
                    not in cancelled_pairs
                }
            data["enabled"] = self._is_active(data, dt_util.utcnow())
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
        window_at = self._window_lookup(self.data)
        occurrences = []
        for entry in self.data["entries"]:
            first = local_now.date() - timedelta(days=1)
            day = first + timedelta(days=(entry["day"] - first.weekday()) % 7)
            while day <= local_now.date() + timedelta(days=8):
                item = occurrence(entry, day, zone, self.data["seed"])
                if (
                    item
                    and item.selected
                    and current < item.start.astimezone(UTC) <= limit
                    and self.data["schedule_enabled"]
                    and self._matches_profile(window_at(item.start), entry)
                ):
                    occurrences.append((item.start.astimezone(UTC), entry, item))
                day += timedelta(days=7)
        occurrences.sort(key=lambda item: (item[0], item[1]["id"]))

        active = {
            item["entry"]["id"]: {
                "end": datetime.fromisoformat(item["end"]).astimezone(UTC),
                "entry": item["entry"],
                "window_id": item.get("window_id"),
            }
            for item in self.data["active"].values()
        }
        candidates = []
        for start, entry, item in occurrences:
            running = active.get(entry["id"])
            window = window_at(start)
            if (
                running
                and window
                and window["id"] == running["window_id"]
                and start <= running["end"]
            ):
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
            if (
                current < item["end"] <= limit
                and item["entry"]["end_action"] != "none"
                and self.data["schedule_enabled"]
                and (window := window_at(item["end"]))
                and window["id"] == item["window_id"]
                and self._matches_profile(window, item["entry"])
            ):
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

    def preview(self, now: datetime, days: int = 7) -> list[dict]:
        """Generate upcoming occurrences, including excluded random events."""
        local_now = dt_util.as_local(now)
        zone = local_now.tzinfo
        assert zone is not None
        result = []
        window_at = self._window_lookup(self.data)
        for entry in self.data["entries"]:
            first = local_now.date() - timedelta(days=(entry["duration"] + 1439) // 1440 + 1)
            day = first + timedelta(days=(entry["day"] - first.weekday()) % 7)
            while day <= local_now.date() + timedelta(days=days):
                item = occurrence(entry, day, zone, self.data["seed"])
                if item and item.end >= local_now and item.start < local_now + timedelta(days=days):
                    window = window_at(item.start)
                    matches = self._matches_profile(window, entry)
                    if len(self.data["profiles"]) > 1 and window and not matches:
                        day += timedelta(days=7)
                        continue
                    reasons = []
                    if not self.data["schedule_enabled"]:
                        reasons.append("schedule_paused")
                    if not matches:
                        reasons.append("no_activation_period")
                    if not item.selected:
                        reasons.append("random")
                    result.append(
                        {
                            "entry_id": item.entry_id,
                            "entity_id": entry["entity_id"],
                            "source_date": day.isoformat(),
                            "start": item.start.isoformat(),
                            "end": item.end.isoformat(),
                            "profile_id": entry.get("profile_id", DEFAULT_PROFILE_ID),
                            "selected": not reasons,
                            "skip_reasons": reasons,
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
            current = dt_util.utcnow()
            enabled = self._is_active(self.data, current)
            if enabled != self.data["enabled"]:
                data = deepcopy(self.data)
                data["enabled"] = enabled
                await self._save(data)
            if current.replace(second=0, microsecond=0) != minute:
                _LOGGER.warning("CASPER skipped a delayed scheduler tick for %s", minute)
                return

            due = []
            current_window = self._window_at(self.data, current)
            if self.data["enabled"]:
                for offset in (-2, -1, 0, 1):
                    day = local_now.date() + timedelta(days=offset)
                    for entry in self.data["entries"]:
                        if not self._matches_profile(current_window, entry):
                            continue
                        item = occurrence(entry, day, zone, self.data["seed"])
                        if item and item.selected and item.start.astimezone(UTC) == minute:
                            due.append((entry, item))
                due.sort(key=lambda value: value[0]["id"])

            for key, active in list(self.data["active"].items()):
                if current_window and (
                    active.get("window_id") != current_window["id"]
                    or not self._matches_profile(current_window, active["entry"])
                ):
                    data = deepcopy(self.data)
                    data["active"].pop(key)
                    await self._save(data)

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
                    await self._execute(active["entry"], active["date"], False, end, minute)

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
                await self._execute(entry, item.source_date.isoformat(), True, item.end, minute)

    async def _execute(
        self, entry: dict, day: str, starting: bool, end: datetime, minute: datetime
    ) -> None:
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
        current = dt_util.utcnow()
        window = self._window_at(self.data, current)
        if (
            current.replace(second=0, microsecond=0) != minute
            or not self._matches_profile(window, entry)
            or (
                not starting
                and (not window or self.data["active"][active_key].get("window_id") != window["id"])
            )
        ):
            _LOGGER.warning("CASPER skipped delayed action %s for %s", key, entry["entity_id"])
            data = deepcopy(self.data)
            data["executed"][key] = "skipped"
            data["enabled"] = self._is_active(data, current)
            if not starting:
                data["active"].pop(active_key, None)
            await self._save(data)
            return
        context = Context()
        has_action = starting or entry["end_action"] != "none"
        try:
            action = await self._call_action(entry, starting, context)
        except HomeAssistantError as err:
            _LOGGER.error("CASPER could not run %s for %s: %s", key, entry["entity_id"], err)
            data = deepcopy(self.data)
            data["executed"][key] = "failed"
            data["last_error"] = f"{entry['entity_id']}: {err}"
            if has_action:
                data["last_action"] = {
                    "entity_id": entry["entity_id"],
                    "phase": "start" if starting else "end",
                    "time": dt_util.utcnow().isoformat(),
                    "result": "failed",
                }
            if not starting:
                data["active"].pop(active_key, None)
            await self._save(data)
            if has_action:
                async_log_entry(
                    self.hass,
                    "C.A.S.P.E.R.",
                    "could not run the scheduled start action"
                    if starting
                    else "could not run the scheduled end action",
                    entity_id=entry["entity_id"],
                    context=context,
                )
            return
        data = deepcopy(self.data)
        data["executed"][key] = "success"
        if has_action:
            data["last_action"] = {
                "entity_id": entry["entity_id"],
                "phase": "start" if starting else "end",
                "time": dt_util.utcnow().isoformat(),
                "result": "success",
                "action": action,
            }
        if starting:
            data["active"][active_key] = {
                "entry": entry,
                "date": day,
                "end": end.astimezone(UTC).isoformat(),
                "window_id": window["id"],
            }
        else:
            data["active"].pop(active_key, None)
        await self._save(data)
        if has_action:
            async_log_entry(
                self.hass,
                "C.A.S.P.E.R.",
                ("ran the scheduled start action" if starting else "ran the scheduled end action")
                + (f" ({action})" if action else ""),
                entity_id=entry["entity_id"],
                context=context,
            )
        self.hass.bus.async_fire(
            EVENT_ENTRY,
            {
                "entry_id": entry["id"],
                "entity_id": entry["entity_id"],
                "phase": "start" if starting else "end",
                "source_date": day,
            },
            context=context,
        )

    async def _call_action(
        self, entry: dict, starting: bool, context: Context | None = None
    ) -> str | None:
        entity_id = entry["entity_id"]
        state = self.hass.states.get(entity_id)
        if state is None or state.state in {"unknown", "unavailable"}:
            raise HomeAssistantError(f"{entity_id} is unavailable")
        domain = entity_id.split(".", 1)[0]
        data = {"entity_id": entity_id}
        if starting and entry["mode"] == "media":
            domain, action = "media_player", "play_media"
            data.update(media_content_id=entry["media_id"], media_content_type=entry["media_type"])
        elif starting and entry["mode"] == "script":
            script = entry["script"]
            if self.hass.states.get(script) is None:
                raise HomeAssistantError(f"{script} does not exist")
            domain, action, data = "script", "turn_on", {"entity_id": script}
        elif not starting and entry["end_action"] == "none":
            return None
        elif not starting and entry["end_action"] == "stop":
            domain, action = "media_player", "media_stop"
        else:
            if domain == "cover":
                open_at_start = (
                    entry["mode"] != "power" or entry.get("cover_start", "open") == "open"
                )
                action = "open_cover" if starting == open_at_start else "close_cover"
            else:
                action = "turn_on" if starting else "turn_off"
        await self.hass.services.async_call(domain, action, data, blocking=True, context=context)
        return f"{domain}.{action}"
