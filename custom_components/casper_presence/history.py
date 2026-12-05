"""Convert Recorder states into reviewable weekly suggestions."""

from datetime import datetime, time, timedelta
from uuid import uuid4

from homeassistant.components.recorder import history
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.recorder import get_instance
from homeassistant.util import dt as dt_util

from .learning import Interval, propose_intervals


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


def learn_from_states(entity_id: str, states: list, start, end, zone) -> dict:
    """Create proposals only from days with a known state throughout the day."""
    domain = entity_id.split(".", 1)[0]
    samples = sorted(
        [(state.last_updated.astimezone(zone), _activity(domain, state.state)) for state in states],
        key=lambda item: item[0],
    )
    by_weekday: dict[int, list[list[Interval]]] = {day: [] for day in range(7)}
    for day_offset in range((end - start).days):
        day = start + timedelta(days=day_offset)
        beginning = datetime.combine(day, time.min, tzinfo=zone)
        ending = datetime.combine(day + timedelta(days=1), time.min, tzinfo=zone)
        previous = [sample for sample in samples if sample[0] <= beginning]
        if not previous or previous[-1][1] is None:
            continue
        current = previous[-1][1]
        in_day = [sample for sample in samples if beginning < sample[0] < ending]
        if any(value is None for _, value in in_day):
            continue
        intervals = []
        pending = None
        valid = True
        for timestamp, value in in_day:
            if value and not current:
                pending = timestamp
            elif not value and current and pending is not None:
                start_minute = pending.hour * 60 + pending.minute
                end_minute = timestamp.hour * 60 + timestamp.minute
                if end_minute > start_minute:
                    intervals.append(Interval(start_minute, end_minute))
                pending = None
            current = value
        if pending is not None:
            later = next(
                (sample for sample in samples if sample[0] >= ending and sample[1] is not True),
                None,
            )
            if later is None or later[1] is not False or later[0] - pending > timedelta(hours=24):
                valid = False
            else:
                start_minute = pending.hour * 60 + pending.minute
                finish = 1440 + later[0].hour * 60 + later[0].minute
                intervals.append(Interval(start_minute, finish))
        if valid:
            by_weekday[day.weekday()].append(intervals)

    proposals = []
    for weekday, days in by_weekday.items():
        for candidate in propose_intervals(days):
            proposals.append(
                {
                    "id": str(uuid4()),
                    "entity_id": entity_id,
                    "day": weekday,
                    "start": candidate.start,
                    "duration": candidate.end - candidate.start,
                    "jitter": 0,
                    "probability": round(candidate.probability * 100),
                    "enabled": True,
                    "mode": "power",
                    "end_action": "off",
                    "script": "",
                    "media_id": "",
                    "media_type": "",
                    "observed_days": candidate.observed_days,
                    "total_days": candidate.total_days,
                }
            )
    return {"proposals": proposals, "usable_days": sum(map(len, by_weekday.values()))}


async def async_learn(hass: HomeAssistant, entity_id: str, days: int) -> dict:
    """Read Recorder history in its executor without changing the saved plan."""
    if hass.states.get(entity_id) is None:
        raise HomeAssistantError(f"{entity_id} does not exist")
    now = dt_util.now()
    zone = now.tzinfo
    assert zone is not None
    end = now.date()
    start = end - timedelta(days=days)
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
    return learn_from_states(entity_id, states, start, end, zone)
