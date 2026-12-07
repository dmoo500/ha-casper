"""Convert Recorder states into reviewable weekly suggestions."""

from bisect import bisect_left
from calendar import monthrange
from datetime import date, datetime, time, timedelta
from uuid import uuid4

from homeassistant.components.recorder import history
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.recorder import get_instance
from homeassistant.util import dt as dt_util

from .learning import Interval, propose_intervals
from .model import probability_level


def period_days(end: date, amount: int, unit: str) -> int:
    """Return a rolling period in complete local days, bounded to two years."""
    if amount < 1:
        raise HomeAssistantError("History period must be positive")

    def months_before(months: int) -> date:
        year, month = divmod(end.year * 12 + end.month - 1 - months, 12)
        return date(year, month + 1, min(end.day, monthrange(year, month + 1)[1]))

    max_days = (end - months_before(24)).days
    if unit == "days":
        days = amount
    elif unit == "weeks":
        days = amount * 7
    elif unit == "months" and amount <= 24:
        days = (end - months_before(amount)).days
    else:
        raise HomeAssistantError("Invalid history period")
    if days > max_days:
        raise HomeAssistantError("History period cannot exceed two years")
    return days


def _activity(domain: str, state: str) -> bool | None:
    if domain == "cover":
        if state in {"open", "opening"}:
            return True
        if state in {"closed", "closing"}:
            return False
    elif domain == "media_player":
        if state in {"on", "playing", "paused", "idle", "buffering"}:
            return True
        if state in {"off", "standby"}:
            return False
    else:
        if state == "on":
            return True
        if state == "off":
            return False
    return None


def learn_from_states(entity_id: str, states: list, start, end, zone, cover_start="open") -> dict:
    """Create proposals from observed intervals without bridging unknown states."""
    domain = entity_id.split(".", 1)[0]
    if cover_start not in {"open", "close"} or (domain != "cover" and cover_start != "open"):
        raise HomeAssistantError("Invalid cover direction")
    samples = []
    for state in states:
        activity = _activity(domain, state.state)
        if domain == "cover" and cover_start == "close" and activity is not None:
            activity = not activity
        samples.append((state.last_updated.astimezone(zone), activity))
    samples.sort(key=lambda item: item[0])
    timestamps = [sample[0] for sample in samples]
    next_non_on: list[int | None] = [None] * (len(samples) + 1)
    for index in range(len(samples) - 1, -1, -1):
        next_non_on[index] = index if samples[index][1] is not True else next_non_on[index + 1]
    by_weekday: dict[int, list[list[Interval]]] = {day: [] for day in range(7)}
    partial_by_weekday: dict[int, list[list[Interval]]] = {day: [] for day in range(7)}
    diagnostics = []
    for day_offset in range((end - start).days):
        day = start + timedelta(days=day_offset)
        beginning = datetime.combine(day, time.min, tzinfo=zone)
        ending = datetime.combine(day + timedelta(days=1), time.min, tzinfo=zone)
        first = bisect_left(timestamps, beginning)
        last = bisect_left(timestamps, ending)
        current = samples[first - 1][1] if first else None
        in_day = samples[first:last]
        initial = current
        intervals = []
        pending = None
        short_intervals = 0
        unpaired_ends = 0
        unfinished = False
        valid = current is not None or bool(
            in_day and in_day[0][0] == beginning and in_day[0][1] is not None
        )
        for timestamp, value in in_day:
            if value is None:
                valid = False
                pending = None
            elif value and current is False:
                pending = timestamp
            elif value is False and current is True and pending is not None:
                start_minute = pending.hour * 60 + pending.minute
                end_minute = timestamp.hour * 60 + timestamp.minute
                if end_minute > start_minute:
                    intervals.append(Interval(start_minute, end_minute))
                else:
                    short_intervals += 1
                pending = None
            elif value is False and current is True:
                unpaired_ends += 1
            current = value
        if pending is not None:
            later_index = next_non_on[last]
            later = samples[later_index] if later_index is not None else None
            if later is None or later[1] is not False or later[0] - pending > timedelta(hours=24):
                valid = False
                unfinished = True
            else:
                start_minute = pending.hour * 60 + pending.minute
                finish = 1440 + later[0].hour * 60 + later[0].minute
                intervals.append(Interval(start_minute, finish))
        if valid:
            by_weekday[day.weekday()].append(intervals)
        elif intervals:
            partial_by_weekday[day.weekday()].append(intervals)
        diagnostics.append(
            {
                "date": day.isoformat(),
                "initial": initial,
                "on": sum(value is True for _, value in in_day),
                "off": sum(value is False for _, value in in_day),
                "unknown": sum(value is None for _, value in in_day),
                "intervals": len(intervals),
                "short_intervals": short_intervals,
                "unpaired_ends": unpaired_ends,
                "unfinished": unfinished,
                "complete_day": valid,
            }
        )

    proposals = []
    for weekday, days in by_weekday.items():
        for candidate in propose_intervals(days, partial_days=partial_by_weekday[weekday]):
            proposal = {
                "id": str(uuid4()),
                "entity_id": entity_id,
                "day": weekday,
                "start": candidate.start,
                "duration": candidate.end - candidate.start,
                "jitter": 0,
                "probability": probability_level(round(candidate.probability * 100)),
                "enabled": True,
                "mode": "power",
                "end_action": "off",
                "script": "",
                "media_id": "",
                "media_type": "",
                "observed_days": candidate.observed_days,
                "total_days": candidate.total_days,
            }
            if domain == "cover":
                proposal["cover_start"] = cover_start
            proposals.append(proposal)
    return {
        "entity_id": entity_id,
        "proposals": proposals,
        "usable_days": sum(map(len, by_weekday.values())),
        "partial_days": sum(map(len, partial_by_weekday.values())),
        "diagnostics": {
            "format": 1,
            "timezone": str(zone),
            "samples": len(samples),
            "days": diagnostics,
        },
    }


async def async_learn(
    hass: HomeAssistant, entity_id: str, amount: int, unit: str = "days", cover_start: str = "open"
) -> dict:
    """Read Recorder history in its executor without changing the saved plan."""
    if hass.states.get(entity_id) is None:
        raise HomeAssistantError(f"{entity_id} does not exist")
    now = dt_util.now()
    zone = now.tzinfo
    assert zone is not None
    end = now.date()
    start = end - timedelta(days=period_days(end, amount, unit))
    start_time = datetime.combine(start, time.min, tzinfo=zone)
    result = await get_instance(hass).async_add_executor_job(
        history.get_significant_states,
        hass,
        start_time,
        now,
        [entity_id],
        None,
        True,
        False,
        False,
        True,
    )
    states = result.get(entity_id, [])
    if not states:
        raise HomeAssistantError(
            f"No Recorder history for {entity_id}; check its retention and exclusions"
        )
    return await hass.async_add_executor_job(
        learn_from_states, entity_id, states, start, end, zone, cover_start
    )
