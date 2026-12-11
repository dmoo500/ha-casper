# CASPER

[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Custom%20Integration-41BDF5?logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![Status](https://img.shields.io/badge/status-early%20release-orange)](#development-status)
[![Vue 3](https://img.shields.io/badge/frontend-Vue%203-4FC08D?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/frontend-TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**C**lever **A**utomated **S**imulation of **P**resence and **E**veryday **R**outines for Home Assistant.

CASPER helps simulate everyday activity while you are away. Create weekly schedules for lights, switches, covers and media players, use Recorder history to suggest routines, and decide when the simulation is allowed to run.

## Development status

> **Early release:** The interface has been tried in Home Assistant, but real-world scheduling and device behavior still need further testing. Use test entities and review your schedules; do not rely on CASPER for security or unattended device control.

The isolated tests currently use Home Assistant 2026.10.4. Compatibility with other versions has not yet been verified.

## Features

- Schedule one or more activation periods with a start and end date, and pause or resume the schedule.
- Edit a weekly schedule for each supported device, including entries lasting across multiple days or weeks.
- Drag and resize entries, or use the keyboard and editable fields.
- Add random timing variation and a probability to each entry.
- Review suggestions from Recorder history before adding them to a schedule.
- Turn lights and switches on or off, open or close covers, and control media players or start Home Assistant scripts.
- Review the generated start and end times and reasons for skipped entries in the seven-day preview. The panel is available in English and German.

## Installation

CASPER is not yet listed in the Home Assistant Marketplace or the HACS default catalog. In HACS, add `https://github.com/dmoo500/ha-casper` as a custom repository in the **Integration** category, then install CASPER. Alternatively, download a [release](https://github.com/dmoo500/ha-casper/releases) or clone the `main` branch and copy `custom_components/casper_presence`, including its `frontend` and `translations` folders, into your Home Assistant configuration directory:

```text
<config>/
└── custom_components/
    └── casper_presence/
```

Restart Home Assistant, then add **CASPER** under **Settings → Devices & services → Add integration**. Open **CASPER** from the sidebar using an administrator account. The simulation starts off. Keep a backup of your Home Assistant configuration before testing custom integrations.

The local source tree must include the built frontend bundle. If you have changed the frontend source, run `npm ci` and `npm run build` in the project directory before copying the integration.

## Getting started

1. Select **Add new entity** under **All entries**, then choose a test device in the dialog using the searchable entity picker. Entities with existing entries are not offered here.
2. Add an entry manually or analyse its history and review the proposed entries in the dialog. The calendar groups weekdays under each week and can be scrolled horizontally. Adjust times, duration, probability, random variation and actions as needed.
3. Use **All entries** to review and edit weekly entries in a shared calendar or separate calendars grouped by area or label. Labels on entities, their devices and their effective areas are included; an entity with several labels appears in each group. Use the controls beside an entity to open its Home Assistant information, add another entry, open its weekly schedule or hide it from the view. Hiding an entity applies to all groups but does not change its entries or execution. Save your changes and inspect the seven-day preview. The calendar uses a light's current reported colour where available and an automatically assigned colour otherwise; colours do not control the devices.
4. Create named profiles such as summer or Christmas holidays, each with its own entries. You can start with an empty profile or copy the currently selected profile. Choose the profile to edit above the calendar; this does not change the active simulation.
5. Add an enabled activation period with a start and end date, choose its profile and enable the schedule. The simulation status shows whether the current time is inside a period.

The device calendar initially shows two weeks and the overview starts with one week. Add a day or week with the buttons, or extend the view by dragging an entry towards the right edge. Drag an entry to move it, or drag its top or bottom edge to adjust its start or end. The calendars show one example of each weekly entry rather than every repetition.

In an entity's weekly schedule, you can remove all its entries in the selected profile after confirmation and save the plan to start over. Saving also cancels pending end actions for that entity in that profile without changing the device's current state. This does not remove entries in other profiles, other entities' entries, activation periods or Recorder history.

While simulation is active, the overview marks the current day and time in Home Assistant's time zone. The last attempted device action and its result remain visible after restart. CASPER also adds an entry to the target entity's Home Assistant activity log; Recorder and Logbook settings may affect whether it is visible.

## Activation and scheduling

CASPER only runs device actions at their scheduled times inside an enabled activation period, including its start but excluding its end. Without an active period, no device actions run. Enabled activation periods cannot overlap.

Every activation period uses one profile. Existing plans and periods are migrated to a profile named **Standard**. Profiles can be renamed, created empty or copied; deleting a profile requires first removing or reassigning all its activation periods, including disabled ones. At least one profile must remain. Profile and period edits take effect only after saving.

Back up Home Assistant before upgrading. Earlier CASPER versions cannot read plans containing profiles; restoring a pre-upgrade backup is necessary if you downgrade.

The schedule switch pauses or enables simulation. Pausing it or reaching the end of an activation period does not change devices. Missed device starts or ends are not replayed when a period begins, the schedule is resumed or Home Assistant restarts. For example, an entry from 08:00 to 12:00 is not started when the activation period begins at 09:00; an entry started at 10:00 is not stopped at 12:00 if the activation period ended at 11:00. Plan and test boundaries carefully so devices are not left in an unwanted state.

An action started in one activation period cannot run its end action in a different period, even when the periods touch or use the same profile. A new profile's scheduled actions run normally within its own period; no action is run merely because the profile changes.

Activation times use the time zone configured in Home Assistant. A nonexistent or ambiguous local time during a daylight-saving transition is rejected. After restart or an edit to the periods, the status immediately reflects the current time, but no missed device actions are replayed.

Each device entry repeats weekly and may last up to 52 weeks. Selected overlapping repetitions of the same entry are combined, so the device remains active without repeated start actions; a skipped repetition does not extend the active interval. Overlapping intervals for the same device from different entries are skipped and reported. Random timing shifts the start and end together. Missed device actions are not replayed.

Random timing can be switched on per entry to shift both its start and end by the same randomly chosen amount of up to five minutes. Existing entries with a nonzero random variation are converted to five minutes; entries without variation remain unchanged.

Choose how often each entry runs: always (100%), very often (90%), often (75%) or 50–50 (50%). Existing intermediate percentages and history suggestions are rounded to the closest option; a 0% entry is disabled rather than activated. Random selection remains stable for each occurrence across restarts.

For a cover, choose whether an entry opens or closes it at the start; the end action does the opposite, unless no end action is selected. Existing entries keep their original open-then-close behaviour. When the start action runs a script, the script controls the start and the default end action closes the cover.

## Learning from history

Select an entity and choose a preset or a custom history period of up to two years. Periods look back from today in Home Assistant's time zone, excluding the current day; months are calendar months with the day clamped at the end of shorter months. CASPER suggests observed intervals from complete days and from partially recorded days when both the start and end are known. It does not infer a transition across unknown or unavailable states. Probabilities use complete days plus partially recorded days on which the matching interval was observed, so they can be less representative when history has gaps. Your Recorder retention and exclusions determine how much history is available. Recorded changes from other automations and previous simulations are included without identifying their cause, so review every suggestion before saving it. CASPER does not automatically add learned suggestions to your plan.

When you add selected suggestions, overlapping entries for the same entity are combined, including across weekdays. Existing entries take precedence: their actions, frequency, random variation and enabled state are retained. If several existing entries are combined, the first existing entry's settings are used. Review the resulting plan before saving.

For covers, select whether to analyse intervals beginning with opening or closing. The resulting suggestions retain that direction. Diagnostics count the selected interval state as “on” and its opposite as “off”.

For troubleshooting, check the analysed entity shown in the suggestions dialog and expand **History diagnostics**. The copyable summary includes dates, the time zone, daily starting states, state and interval counts, and whether a day is complete; it does not include the entity name or exact switching times. Review it before sharing: the summary can still reveal activity patterns. CASPER does not send it automatically.

Other automations remain enabled and can also change a device while CASPER is running. Review their schedules to avoid conflicting actions; CASPER does not detect or disable them.

## Media and scripts

For a media player, an entry can turn the player on or request playback using a media ID and type. Alternatively, an entry can run a Home Assistant script; the script is responsible for controlling the device. Choose whether the end action turns the device off, stops playback for a media player, or does nothing. Verify the selected actions with test devices before enabling a schedule.

After an action, CASPER emits the `casper_presence_entry` event with the entry ID, entity ID, phase (`start` or `end`) and source date. Other Home Assistant automations can react to this event.

## Entities

CASPER provides these entities (entity IDs can differ if renamed):

| Entity | Purpose |
| --- | --- |
| `binary_sensor.casper` | Read-only status: active only while the schedule is enabled and an activation period is in progress. |
| `switch.casper_schedule` | Enable or pause the scheduled simulation. |
| `calendar.casper_activation_periods` | Read-only view of enabled activation periods, even while the schedule switch is off. Edit periods in the CASPER panel. |
| `sensor.casper_next_activation` | Next planned activation boundary. |
| `sensor.casper_next_deactivation` | Next planned deactivation boundary. |
| `sensor.casper_next_planned_device_action` | Next selected device action within seven days, with entity, entry and start/end phase attributes. |

The previous `switch.casper` is no longer provided. Update automations and dashboards to use the read-only `binary_sensor.casper` for status and `switch.casper_schedule` to pause or enable the schedule. The old entity registry entry may remain unavailable until removed in Home Assistant.

These are planned times, not guarantees that an action will run: skipped overlaps, availability and errors can affect execution. The timestamp sensors are unknown when no matching future time is available.

## Development

The isolated Python test environment uses Python 3.14.2 or newer for the current Home Assistant test dependency. The frontend checks have been run with Node.js 26.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -e '.[dev]'
npm ci
npm run lint:check
npm run build
npm test
.venv/bin/ruff check custom_components tests
.venv/bin/ruff format --check custom_components tests
.venv/bin/pytest -q
```

Use `npm run lint` to apply the same Vue/TypeScript formatting and lint fixes used by the Music Assistant frontend. The frontend bundle is generated in `custom_components/casper_presence/frontend`. Reviews follow the checks in [docs/code-review.md](docs/code-review.md).
