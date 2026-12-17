# CASPER workflows

These diagrams supplement the [README](../README.md); see its activation rules, warnings and limitations before enabling a schedule.

## Set up a schedule

```mermaid
flowchart TD
    A[Open Planning and choose or create a profile] --> B[Add a test device]
    B --> C[Add entries or review history suggestions]
    C --> D[Save and inspect the Preview tab]
    D --> E[Add an enabled activation period for the profile]
    E --> F[Save the period and resume control if paused]
    F --> G[Check preview; scheduled actions can run during the matching period]
```

An eligible action can still be skipped or fail. Period boundaries, random selection and device availability matter; see [Activation and scheduling](../README.md#activation-and-scheduling).

## Edit a calendar on a touchscreen

Each calendar starts with **Drag and resize** off. Tap the button to switch modes; the coloured border and button state show when it is on.

```mermaid
flowchart TD
    A[Touch a calendar entry] --> B{Drag and resize enabled?}
    B -- No --> C[Swipe to scroll, or tap to edit]
    B -- Yes --> D[Drag entry or edge, or tap entry to edit]
    C --> E[Enable Drag and resize when needed]
    D --> F[Switch it off to scroll freely over entries]
```

On a computer, use the mouse to drag or open an entry with the keyboard. See [Using the calendars](../README.md#using-the-calendars).

## Learn from history

```mermaid
flowchart TD
    A[Choose an entity and history period] --> B[Analyse Recorder history]
    B --> C[Review suggestions and diagnostics]
    C --> D{Add suggestions?}
    D -- No --> E[Leave the plan unchanged]
    D -- Yes --> F[Select suggestions and add them]
    F --> G[Review merged entries and save the plan]
```

Suggestions are not added automatically. History gaps, Recorder retention and other automations affect the result; see [Learning from history](../README.md#learning-from-history).
