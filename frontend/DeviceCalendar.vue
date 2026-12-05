<script setup lang="ts">
import { loadHaComponents } from "@kipk/load-ha-components";
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { entityAppearance } from "./calendar-appearance";
import { useCalendarDrag } from "./composables/useCalendarDrag";
import {
  CALENDAR_DAYS,
  calendarSegments,
  calendarWeekSpans,
  formatTime,
  layoutCalendarSegments,
} from "./time";
import type { Entry, HomeAssistant } from "./types";

const props = defineProps<{
  entries: Entry[];
  days: string[];
  showEntities?: boolean;
  hass?: HomeAssistant | null;
}>();
const { t } = useI18n();
const emit = defineEmits<{
  update: [entry: Entry];
  edit: [entry: Entry];
}>();
const calendar = ref<HTMLElement | null>(null);
const visibleDays = ref(props.showEntities ? 7 : 14);
const iconReady = ref(false);
const iconError = ref(false);
const weeks = computed(() => calendarWeekSpans(visibleDays.value));
const segments = computed(() =>
  calendarSegments(props.entries, visibleDays.value).map((day) =>
    layoutCalendarSegments(day, props.showEntities ? 50 : 30),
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
const legend = computed(() =>
  [...appearances.value]
    .map(([id, appearance]) => ({ id, ...appearance }))
    .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id)),
);
function appearance(id: string) {
  return appearances.value.get(id) ?? entityAppearance(props.hass ?? null, id);
}
async function loadIcons(): Promise<void> {
  iconError.value = false;
  try {
    await loadHaComponents(["ha-icon"]);
    iconReady.value = true;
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
const { pointerDown, pointerMove, pointerUp, pointerCancel } = useCalendarDrag(
  calendar,
  (entry) => emit("update", entry),
  (entry) => emit("edit", entry),
  () => extend(7),
);
</script>

<template>
  <div v-if="showEntities" class="calendar-legend">
    <span
      v-for="item in legend"
      :key="item.id"
      class="legend-item"
      :title="item.id"
    >
      <span
        class="legend-icon"
        :style="{ background: item.background, color: item.foreground }"
      >
        <ha-icon v-if="iconReady" :icon.prop="item.icon" />
      </span>
      {{ item.name }}
    </span>
  </div>
  <p v-if="iconError" class="notice error" role="alert">
    {{ t("calendar_icon_error") }}
    <button @click="loadIcons">{{ t("retry") }}</button>
  </p>
  <div class="row">
    <button :disabled="visibleDays === CALENDAR_DAYS" @click="extend(1)">
      {{ t("add_day") }}
    </button>
    <button :disabled="visibleDays === CALENDAR_DAYS" @click="extend(7)">
      {{ t("add_week") }}
    </button>
  </div>
  <div ref="calendar" class="calendar-scroll">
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
          v-for="segment in segments[index - 1]"
          :key="segment.entry.id"
          :class="['event', { disabled: !segment.entry.enabled }]"
          :style="{
            top: `${(segment.start / 1440) * 1056}px`,
            height: `${Math.max(showEntities ? 36 : 22, (segment.duration / 1440) * 1056)}px`,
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
            class="event-move"
            :aria-label="
              t(showEntities ? 'entity_event_label' : 'event_label', {
                name: appearance(segment.entry.entity_id).name,
                day: days[segment.entry.day],
                time: formatTime(segment.entry.start),
                duration: segment.entry.duration,
              })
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
              segment.first &&
              pointerDown($event, segment.entry, false, index - 1)
            "
            @click="
              (!segment.first || $event.detail === 0) &&
              emit('edit', segment.entry)
            "
          >
            <ha-icon
              v-if="showEntities && iconReady"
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
            @pointerdown="pointerDown($event, segment.entry, true, index - 1)"
            @click="$event.detail === 0 && emit('edit', segment.entry)"
          >
            ⋮
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
