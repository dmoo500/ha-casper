<script setup lang="ts">
import { loadHaComponents } from "@kipk/load-ha-components";
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { entityAppearance, entityLabels } from "../helpers/calendar-appearance";
import { checkedValue, openEntityInfo } from "../helpers/ha";
import { useCalendarDrag } from "../composables/useCalendarDrag";
import {
  CALENDAR_DAYS,
  calendarSegments,
  calendarWeekSpans,
  currentCalendarTime,
  formatTime,
  layoutCalendarSegments,
} from "../helpers/time";
import type { Entry, HomeAssistant } from "../types";

const props = defineProps<{
  entries: Entry[];
  days: string[];
  showEntities?: boolean;
  hass?: HomeAssistant | null;
  hiddenEntities?: string[];
  entityNames?: ReadonlyMap<string, string>;
  active?: boolean;
  now?: Date;
}>();
const { t } = useI18n();
const emit = defineEmits<{
  update: [entry: Entry];
  edit: [entry: Entry];
  add: [entityId: string];
  schedule: [entityId: string];
  visibility: [entityId: string, visible: boolean];
}>();
const calendar = ref<HTMLElement | null>(null);
const touchEditing = ref(false);
const visibleDays = ref(props.showEntities ? 7 : 14);
const iconReady = ref(false);
const stateIconReady = ref(false);
const iconError = ref(false);
const clock = computed(() => {
  if (!props.showEntities || !props.active || !props.hass || !props.now)
    return null;
  try {
    return currentCalendarTime(props.now, props.hass.config.time_zone);
  } catch (error) {
    console.error(
      "CASPER could not determine the current calendar time",
      error,
    );
    return null;
  }
});
const weeks = computed(() => calendarWeekSpans(visibleDays.value));
const visibleEntries = computed(() =>
  props.entries.filter(
    (entry) => !props.hiddenEntities?.includes(entry.entity_id),
  ),
);
const segments = computed(() =>
  calendarSegments(visibleEntries.value, visibleDays.value).map((day) =>
    layoutCalendarSegments(day, 60),
  ),
);
const columns = computed(() =>
  segments.value.map((day) =>
    props.showEntities
      ? Math.max(180, ...day.map((segment) => segment.lanes * 88))
      : 110,
  ),
);
const appearances = computed(
  () =>
    new Map(
      [...new Set(props.entries.map((entry) => entry.entity_id))].map((id) => [
        id,
        entityAppearance(props.hass ?? null, id),
      ]),
    ),
);
const labels = computed(
  () =>
    props.entityNames ??
    entityLabels(
      props.hass ?? null,
      props.entries.map((entry) => entry.entity_id),
    ),
);
const legend = computed(() =>
  [...appearances.value]
    .map(([id, appearance]) => ({
      id,
      ...appearance,
      name: labels.value.get(id) ?? appearance.name,
    }))
    .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id)),
);
function appearance(id: string) {
  const value =
    appearances.value.get(id) ?? entityAppearance(props.hass ?? null, id);
  return { ...value, name: labels.value.get(id) ?? value.name };
}
async function loadIcons(): Promise<void> {
  iconError.value = false;
  try {
    await loadHaComponents(["ha-icon"]);
    iconReady.value = true;
    await loadHaComponents(["ha-state-icon"]);
    stateIconReady.value = true;
  } catch (error) {
    console.error("CASPER could not load Home Assistant icons", error);
    iconError.value = true;
  }
}
onMounted(() => {
  if (props.showEntities) void loadIcons();
});
function extend(days: number): void {
  visibleDays.value = Math.min(CALENDAR_DAYS, visibleDays.value + days);
}
const { pointerDown, pointerMove, pointerUp, pointerCancel, clickEntry } =
  useCalendarDrag(
    calendar,
    (entry) => emit("update", entry),
    (entry) => emit("edit", entry),
    () => extend(7),
    touchEditing,
  );
</script>

<template>
  <div v-if="showEntities" class="calendar-legend">
    <div
      v-for="item in legend"
      :key="item.id"
      class="legend-item"
      :title="item.id"
    >
      <ha-checkbox
        class="legend-label"
        :checked.prop="!hiddenEntities?.includes(item.id)"
        @change="emit('visibility', item.id, checkedValue($event))"
      >
        <span
          class="legend-icon"
          :style="{ background: item.background, color: item.foreground }"
        >
          <ha-state-icon
            v-if="stateIconReady && hass?.states[item.id]"
            :hass.prop="hass"
            :state-obj.camel.prop="hass.states[item.id]"
          />
          <ha-icon v-else-if="iconReady" :icon.prop="item.icon" />
        </span>
        {{ item.name }}
      </ha-checkbox>
      <ha-icon-button
        class="icon-button"
        :label.prop="t('entity_info_for', { name: item.name })"
        @click="openEntityInfo($event, item.id)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
      </ha-icon-button>
      <ha-icon-button
        class="icon-button"
        :label.prop="t('add_entry_for', { name: item.name })"
        @click="emit('add', item.id)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </ha-icon-button>
      <ha-icon-button
        class="icon-button"
        :label.prop="t('schedule_for', { name: item.name })"
        @click="emit('schedule', item.id)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16M8 14h2M14 14h2" />
        </svg>
      </ha-icon-button>
    </div>
  </div>
  <p v-if="showEntities && !visibleEntries.length" class="muted" role="status">
    {{ t("overview_hidden") }}
  </p>
  <p v-if="iconError" class="notice error" role="alert">
    {{ t("calendar_icon_error") }}
    <ha-button @click="loadIcons">{{ t("retry") }}</ha-button>
  </p>
  <p
    v-if="showEntities && active && hass && now && !clock"
    class="notice error"
    role="alert"
  >
    {{ t("calendar_clock_error") }}
  </p>
  <div class="row">
    <ha-button :disabled="visibleDays === CALENDAR_DAYS" @click="extend(1)">
      {{ t("add_day") }}
    </ha-button>
    <ha-button :disabled="visibleDays === CALENDAR_DAYS" @click="extend(7)">
      {{ t("add_week") }}
    </ha-button>
    <button
      type="button"
      class="calendar-touch-toggle"
      :class="{ active: touchEditing }"
      :aria-label="t('calendar_touch_edit')"
      :aria-pressed="touchEditing"
      @click="touchEditing = !touchEditing"
    >
      {{ t("calendar_touch_edit") }}:
      {{ touchEditing ? t("calendar_touch_on") : t("calendar_touch_off") }}
    </button>
  </div>
  <div
    ref="calendar"
    :class="['calendar-scroll', { 'touch-editing': touchEditing }]"
  >
    <div
      class="calendar"
      :style="{
        gridTemplateColumns: `55px ${columns.map((width) => `${width}px`).join(' ')}`,
      }"
    >
      <div class="time-heading">{{ t("time") }}</div>
      <div
        v-for="(span, index) in weeks"
        :key="index"
        class="week-heading"
        :style="{ gridColumn: `span ${span}` }"
      >
        {{ t("week_heading", { week: index + 1 }) }}
      </div>
      <div v-for="index in visibleDays" :key="index" class="day-heading">
        {{ days[(index - 1) % 7] }}
      </div>
      <div class="hours">
        <span v-for="i in 24" :key="i" :style="{ top: `${(i - 1) * 44}px` }"
          >{{ String(i - 1).padStart(2, "0") }}:00</span
        >
      </div>
      <div
        v-for="index in visibleDays"
        :key="index"
        class="day-column"
        :aria-label="
          t('week_label', {
            day: days[(index - 1) % 7],
            week: Math.ceil(index / 7),
          })
        "
        @pointermove="pointerMove"
        @pointerup="pointerUp"
        @pointercancel="pointerCancel"
      >
        <div
          v-if="clock && index === clock.day + 1"
          class="current-time"
          :style="{ top: `${(clock.minute / 1440) * 1056}px` }"
          :title="t('current_time', { time: formatTime(clock.minute) })"
          aria-hidden="true"
        ></div>
        <div
          v-for="segment in segments[index - 1]"
          :key="segment.entry.id"
          :class="['event', { disabled: !segment.entry.enabled }]"
          :style="{
            top: `${(segment.start / 1440) * 1056}px`,
            height: `${Math.max(44, (segment.duration / 1440) * 1056)}px`,
            left: `calc(${(segment.lane / segment.lanes) * 100}% + 3px)`,
            width: `calc(${100 / segment.lanes}% - 6px)`,
            ...(showEntities
              ? {
                  background: appearance(segment.entry.entity_id).background,
                  color: appearance(segment.entry.entity_id).foreground,
                }
              : {}),
          }"
        >
          <button
            v-if="segment.first"
            class="event-resize"
            :aria-label="
              t(
                showEntities
                  ? 'entity_start_resize_label'
                  : 'start_resize_label',
                {
                  name: appearance(segment.entry.entity_id).name,
                  day: days[segment.entry.day],
                  time: formatTime(segment.entry.start),
                },
              )
            "
            @pointerdown="
              pointerDown($event, segment.entry, 'start', index - 1)
            "
            @click="clickEntry($event, segment.entry)"
          >
            ⋮
          </button>
          <button
            class="event-move"
            :aria-label="
              t(showEntities ? 'entity_event_label' : 'event_label', {
                name: appearance(segment.entry.entity_id).name,
                day: days[segment.entry.day],
                time: formatTime(segment.entry.start),
                duration: segment.entry.duration,
              }) +
              `; ${t('history_probability', { probability: segment.entry.probability })}`
            "
            :title="
              showEntities
                ? t('entity_event_label', {
                    name: appearance(segment.entry.entity_id).name,
                    day: days[segment.entry.day],
                    time: formatTime(segment.entry.start),
                    duration: segment.entry.duration,
                  })
                : undefined
            "
            @pointerdown="
              pointerDown(
                $event,
                segment.entry,
                'move',
                index - 1,
                segment.first,
              )
            "
            @click="clickEntry($event, segment.entry, !segment.first)"
          >
            <span class="event-probability" aria-hidden="true">
              {{ segment.entry.probability }}%
            </span>
            <ha-state-icon
              v-if="
                showEntities &&
                stateIconReady &&
                hass?.states[segment.entry.entity_id]
              "
              :hass.prop="hass"
              :state-obj.camel.prop="hass.states[segment.entry.entity_id]"
            />
            <ha-icon
              v-else-if="showEntities && iconReady"
              :icon.prop="appearance(segment.entry.entity_id).icon"
            />
            <span v-if="showEntities" class="event-name">
              {{ appearance(segment.entry.entity_id).name }}
            </span>
            {{ segment.first ? formatTime(segment.entry.start) : "↳" }}
            {{
              segment.last
                ? `–${formatTime(segment.start + segment.duration)}`
                : "…"
            }}
          </button>
          <button
            v-if="segment.last"
            class="event-resize"
            :aria-label="
              t(showEntities ? 'entity_resize_label' : 'resize_label', {
                name: appearance(segment.entry.entity_id).name,
                day: days[segment.entry.day],
                time: formatTime(segment.entry.start),
              })
            "
            @pointerdown="pointerDown($event, segment.entry, 'end', index - 1)"
            @click="clickEntry($event, segment.entry)"
          >
            ⋮
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
