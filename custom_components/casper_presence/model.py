"""Validation for user-editable CASPER plans."""

from datetime import UTC, datetime, tzinfo
from itertools import pairwise
from uuid import UUID

import voluptuous as vol
from homeassistant.core import valid_entity_id
from homeassistant.util import dt as dt_util

_DAY = vol.All(int, vol.Range(min=0, max=6))
_MINUTE = vol.All(int, vol.Range(min=0, max=1439))
_DURATION = vol.All(int, vol.Range(min=1, max=52 * 7 * 1440))
PROBABILITIES = (50, 75, 90, 100)
DEFAULT_PROFILE_ID = "00000000-0000-4000-8000-000000000001"


def probability_level(value: int) -> int:
    """Round a percentage to the nearest supported probability."""
    return min(PROBABILITIES, key=lambda level: (abs(level - value), level))


def _id(value: str) -> str:
    if not isinstance(value, str):
        raise vol.Invalid("Invalid entry ID")
    try:
        UUID(value)
    except ValueError as err:
        raise vol.Invalid("Invalid entry ID") from err
    return value


def _entity(value: str) -> str:
    if (
        not isinstance(value, str)
        or not valid_entity_id(value)
        or value.split(".", 1)[0] not in {"light", "switch", "cover", "media_player"}
    ):
        raise vol.Invalid("Select a light, switch, cover or media player")
    return value


def _script(value: str) -> str:
    if value and (not valid_entity_id(value) or not value.startswith("script.")):
        raise vol.Invalid("Select a script entity")
    return value


def control_time(value: str, zone: tzinfo) -> datetime:
    """Resolve a local minute unambiguously in the Home Assistant time zone."""
    try:
        local = datetime.strptime(value, "%Y-%m-%dT%H:%M")
    except (TypeError, ValueError) as err:
        raise vol.Invalid("Use a valid local date and time") from err
    if local.strftime("%Y-%m-%dT%H:%M") != value:
        raise vol.Invalid("Use a valid local date and time")
    first = local.replace(tzinfo=zone, fold=0)
    second = local.replace(tzinfo=zone, fold=1)
    if (
        first.astimezone(UTC).astimezone(zone).replace(tzinfo=None) != local
        or second.astimezone(UTC).astimezone(zone).replace(tzinfo=None) != local
    ):
        raise vol.Invalid("This local time does not exist due to daylight saving")
    if first.utcoffset() != second.utcoffset():
        raise vol.Invalid("This local time is ambiguous due to daylight saving")
    return first.astimezone(UTC)


ENTRY_SCHEMA = vol.Schema(
    {
        vol.Required("id"): _id,
        vol.Optional("profile_id"): _id,
        vol.Required("entity_id"): _entity,
        vol.Required("day"): _DAY,
        vol.Required("start"): _MINUTE,
        vol.Required("duration"): _DURATION,
        vol.Required("jitter"): vol.All(int, vol.Range(min=0, max=720)),
        vol.Required("probability"): vol.All(int, vol.Range(min=0, max=100)),
        vol.Required("enabled"): bool,
        vol.Required("mode"): vol.In({"power", "media", "script"}),
        vol.Optional("cover_start"): vol.In({"open", "close"}),
        vol.Required("end_action"): vol.In({"off", "stop", "none"}),
        vol.Required("script"): vol.All(str, _script),
        vol.Required("media_id"): vol.All(str, vol.Length(max=2048)),
        vol.Required("media_type"): vol.All(str, vol.Length(max=128)),
    }
)

WINDOW_SCHEMA = vol.Schema(
    {
        vol.Required("id"): _id,
        vol.Optional("profile_id"): _id,
        vol.Required("start"): str,
        vol.Required("end"): str,
        vol.Required("enabled"): bool,
    }
)

PROFILE_SCHEMA = vol.Schema(
    {
        vol.Required("id"): _id,
        vol.Required("name"): vol.All(str, vol.Strip, vol.Length(min=1, max=100)),
    }
)


def validate_profiles(profiles: list, entries: list, windows: list) -> list[dict]:
    """Validate profiles and all references, including disabled periods."""
    profiles = vol.All(list, vol.Length(min=1, max=100), [PROFILE_SCHEMA])(profiles)
    ids = [profile["id"] for profile in profiles]
    if len(set(ids)) != len(ids) or len({p["name"].casefold() for p in profiles}) != len(ids):
        raise vol.Invalid("Profile IDs and names must be unique")
    if any(item.get("profile_id", DEFAULT_PROFILE_ID) not in ids for item in entries + windows):
        raise vol.Invalid("Every entry and activation period must reference an existing profile")
    return profiles


def validate_plan(entries: list, windows: list) -> tuple[list[dict], list[dict]]:
    """Reject ambiguous control windows and invalid device actions."""
    entries = vol.Schema([ENTRY_SCHEMA])(entries)
    windows = vol.Schema([WINDOW_SCHEMA])(windows)
    if len(entries) > 2000 or len(windows) > 100:
        raise vol.Invalid("The plan is too large")
    ids = [item["id"] for item in entries + windows]
    if len(set(ids)) != len(ids):
        raise vol.Invalid("Entry IDs must be unique")
    for item in entries:
        item["jitter"] = 5 if item["jitter"] else 0
        if item["probability"] == 0:
            item["enabled"] = False
            item["probability"] = 100
        else:
            item["probability"] = probability_level(item["probability"])
        domain = item["entity_id"].split(".", 1)[0]
        if "cover_start" in item and domain != "cover":
            raise vol.Invalid("Cover direction is only valid for covers")
        if item["mode"] == "media" and (
            domain != "media_player" or not item["media_id"] or not item["media_type"]
        ):
            raise vol.Invalid("Media playback needs a media player, media ID and type")
        if item["mode"] == "script" and not item["script"]:
            raise vol.Invalid("A script is required")
        if item["end_action"] == "stop" and domain != "media_player":
            raise vol.Invalid("Only media players can stop playback")

    zone = dt_util.get_default_time_zone()
    occupied: list[tuple[datetime, datetime]] = []
    for window in windows:
        start = control_time(window["start"], zone)
        end = control_time(window["end"], zone)
        if end <= start:
            raise vol.Invalid("Activation end must be after its start")
        if not window["enabled"]:
            continue
        occupied.append((start, end))
    occupied.sort()
    if any(left[1] > right[0] for left, right in pairwise(occupied)):
        raise vol.Invalid("Activation windows must not overlap")
    return entries, windows
