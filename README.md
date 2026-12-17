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

Restart Home Assistant, then add **CASPER** under **Settings → Devices & services → Add integration**. Open **CASPER** from the sidebar using an administrator account. Presence control starts inactive. Keep a backup of your Home Assistant configuration before testing custom integrations.

The local source tree must include the built frontend bundle. If you have changed the frontend source, run `npm ci` and `npm run build` in the project directory before copying the integration.

## Getting started

1. Open **Planning** and choose a profile above the calendar. You can create named profiles, such as summer or Christmas holidays, either empty or as a copy of the selected profile. Choosing a profile to edit does not change the active presence control.
2. Select **Add new entity** under **All entries**, then choose a test device using the searchable entity picker. Entities with existing entries are not offered here.
3. Add an entry manually or analyse its history and review the suggestions. Adjust times, duration, probability, random variation and actions as needed.
4. Save your changes and inspect the seven-day preview on **Preview**.
5. Add an enabled activation period with a start and end date, choose its profile and save again. If control is paused, resume it and check the preview; the status shows whether control is active.

The overview above the tabs shows status at a glance. Use **Planning** for activation periods, profiles and calendars, and **Preview** for planned actions in the next 7 or 30 days. **History** shows CASPER entries from the Home Assistant logbook for the last 7 or 30 days, up to 200 entries. Unsaved changes remain available when switching tabs, but the preview uses the last saved plan and does not guarantee execution.

![CASPER overview showing inactive presence control, paused control and a seven-day preview](docs/images/casper-dashboard.png)

![CASPER history showing an example device action](docs/images/casper-history.png)

History depends on Recorder and Logbook retention and exclusions; a 30-day query can be slower on large installations. Older entries may not contain the exact service called, and an accepted service call does not guarantee that a physical device changed.

See the [workflow diagrams](docs/user-flows.md) for an overview of setup, touch editing and history suggestions.

### Using the calendars

The device calendar initially shows two weeks and the overview starts with one week. Weekdays are grouped under each week, and each entry appears once as an example of its weekly recurrence. Add a day or week with the buttons, or extend the view by dragging an entry towards the right edge.

The percentage on each entry is its configured chance of being selected, not a guarantee that the action will run. Activation periods and the control pause also affect execution.

![Overview calendar with example lights and weekly entries](docs/images/casper-overview.png)

| Input | Move or change an entry | Scroll or open an entry |
| --- | --- | --- |
| Mouse | Drag the entry to move it, or its top or bottom edge to change its start or end. | Scroll the calendar; click an entry to edit it. |
| Touch, **Drag and resize: off** | Protected against accidental dragging. | Swipe over entries to scroll the calendar or page; tap an entry to edit it. |
| Touch, **Drag and resize: on** | Drag the entry or its edges. A coloured border marks the active mode. | Tap an entry to edit it. Switch the mode off to scroll freely over entries again. |
| Keyboard | Open an entry and use its fields or buttons. | Tab to an entry and open it. |

On a touchscreen, the coloured border and the button indicate when dragging is enabled:

![Mobile calendar with drag and resize enabled and a turquoise border](docs/images/casper-mobile-calendar.png)

The touch setting applies separately to each displayed calendar. In **All entries**, use a shared calendar or group calendars by area or label:

| Control or display | Behaviour |
| --- | --- |
| Group by area or label | Includes labels on entities, their devices and their effective areas. An entity with several labels appears in each group. |
| Entity controls | Open Home Assistant information, add an entry, open the weekly schedule or hide the entity. Hiding applies to all groups but does not change entries or execution. |
| Entry colours | Use the light's current reported colour where available, or an automatically assigned colour. Colours do not control devices. |

In an entity's weekly schedule, you can remove all its entries in the selected profile after confirmation and save the plan to start over. Saving also cancels pending end actions for that entity in that profile without changing the device's current state. This does not remove entries in other profiles, other entities' entries, activation periods or Recorder history.

While simulation is active, the overview marks the current day and time in Home Assistant's time zone. The last attempted device action and its result remain visible after restart. CASPER also adds an entry to the target entity's Home Assistant activity log; Recorder and Logbook settings may affect whether it is visible.

## Activation and scheduling

CASPER only runs device actions at their scheduled times inside an enabled activation period, including its start but excluding its end. Without an active period, no device actions run. Enabled activation periods cannot overlap.

Every activation period uses one profile. Existing plans and periods are migrated to a profile named **Standard**. Profiles can be renamed, created empty or copied; deleting a profile requires first removing or reassigning all its activation periods, including disabled ones. At least one profile must remain. Profile and period edits take effect only after saving.

Back up Home Assistant before upgrading. Earlier CASPER versions cannot read plans containing profiles; restoring a pre-upgrade backup is necessary if you downgrade.

The presence control switch pauses or resumes all scheduled actions without changing the individual entries or activation periods. Plan and test boundaries carefully so devices are not left in an unwanted state:

| Situation | Behaviour |
| --- | --- |
| Control paused or activation period ends | Devices are not changed just because control was paused or the period ended. |
| An action was missed | Starts and ends are not replayed when a period begins, control resumes or Home Assistant restarts. For example, an 08:00–12:00 entry does not start when its period begins at 09:00; a device started at 10:00 is not stopped at 12:00 if its period ended at 11:00. |
| Start and end fall in different periods | The end action does not run, even if the periods touch or use the same profile. A new profile's scheduled actions run normally within its own period; changing profiles alone does not run an action. |

Activation times use the time zone configured in Home Assistant. A nonexistent or ambiguous local time during a daylight-saving transition is rejected. After restart or an edit to the periods, the status immediately reflects the current time, but no missed device actions are replayed.

Each device entry repeats weekly and may last up to 52 weeks. Selected overlapping repetitions of the same entry are combined, so the device remains active without repeated start actions; a skipped repetition does not extend the active interval. Overlapping intervals for the same device from different entries are skipped and reported. Random timing shifts the start and end together. Missed device actions are not replayed.

Random timing can be switched on per entry to shift both its start and end by the same randomly chosen amount of up to five minutes. Existing entries with a nonzero random variation are converted to five minutes; entries without variation remain unchanged.

Choose how often each entry runs: always (100%), very often (90%), often (75%) or 50–50 (50%). Existing intermediate percentages and history suggestions are rounded to the closest option; a 0% entry is disabled rather than activated. Random selection remains stable for each occurrence across restarts.

In the preview, select the info button next to a skipped entry to see its reasons. More than one reason may apply:

| Reason | Meaning |
| --- | --- |
| Control paused | The presence control switch is off. |
| No matching activation period | There is no matching enabled activation period and profile at the entry's start. |
| Not selected randomly | This occurrence was not selected by its frequency setting. |

The preview is not a guarantee of execution; overlapping intervals, device availability and errors can also affect actions.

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
| `switch.casper_schedule` | Pause or resume presence control. |
| `calendar.casper_activation_periods` | Read-only view of enabled activation periods, even while the schedule switch is off. Edit periods in the CASPER panel. |
| `sensor.casper_next_activation` | Next planned activation boundary. |
| `sensor.casper_next_deactivation` | Next planned deactivation boundary. |
| `sensor.casper_next_planned_device_action` | Next selected device action within seven days, with entity, entry and start/end phase attributes. |
| `sensor.casper_last_device_action` | Time of the last attempted device action, with entity, phase, result and, when available, action attributes. Unknown until an action is attempted. |
| `sensor.casper_last_recorded_error` | Whether an error has been recorded, with the full message in its `message` attribute. This is the last recorded error, not the current health status; later successful actions do not clear it. |

The previous `switch.casper` is no longer provided. Update automations and dashboards to use the read-only `binary_sensor.casper` for status and `switch.casper_schedule` to pause or enable the schedule. The old entity registry entry may remain unavailable until removed in Home Assistant.

These are planned times, not guarantees that an action will run: skipped overlaps, availability and errors can affect execution. The timestamp sensors are unknown when no matching future time is available.

## Development

The isolated Python test environment uses Python 3.14.2 or newer for the current Home Assistant test dependency. CI runs the frontend checks with Node.js 24.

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

### Browser tests and screenshots

Install Playwright's Chromium once with `npx playwright install chromium`. Run `npm run test:browser` for fast calendar interaction tests with a simulated panel and synthetic data.

Run `npm run screenshots` to rebuild the frontend and generate the documentation images in `docs/images`. This requires Docker (including OrbStack) and downloads the pinned Home Assistant image on first use. The command creates a temporary Home Assistant, a local-only proxy and synthetic lights and schedules; the schedule stays disabled and no real devices or existing Home Assistant data are used. It waits until Home Assistant has started, then removes the temporary containers, networks and configuration. Review the images before committing them; they are not committed automatically. If the command is forcibly interrupted, check Docker for resources named `casper-screenshots-*` and remove only those belonging to the interrupted run.
