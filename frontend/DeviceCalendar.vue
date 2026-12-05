<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useCalendarDrag } from "./composables/useCalendarDrag";
import {
  CALENDAR_DAYS,
  calendarSegments,
  calendarWeekSpans,
  formatTime,
} from "./time";
import type { Entry } from "./types";

const props = defineProps<{ entries: Entry[]; days: string[] }>();
const { t } = useI18n();
const emit = defineEmits<{
  update: [entry: Entry];
  edit: [entry: Entry];
}>();
const calendar = ref<HTMLElement | null>(null);
const visibleDays = ref(14);
const weeks = computed(() => calendarWeekSpans(visibleDays.value));
const segments = computed(() =>
  calendarSegments(props.entries, visibleDays.value),
);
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
      :style="{ gridTemplateColumns: `55px repeat(${visibleDays}, 110px)` }"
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
            height: `${Math.max(22, (segment.duration / 1440) * 1056)}px`,
          }"
        >
          <button
            class="event-move"
            :aria-label="
              t('event_label', {
                day: days[segment.entry.day],
                time: formatTime(segment.entry.start),
                duration: segment.entry.duration,
              })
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
              t('resize_label', {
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
