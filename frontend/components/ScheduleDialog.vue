<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import DeviceCalendar from "./DeviceCalendar.vue";
import EntityPicker from "./EntityPicker.vue";
import ModalDialog from "./ModalDialog.vue";
import {
  HISTORY_LIMITS,
  historyPeriod,
  maxHistoryDays,
  type HistoryPeriod,
  type HistoryUnit,
} from "../helpers/history-period";
import type { Entry, HomeAssistant } from "../types";

const props = defineProps<{
  hass: HomeAssistant | null;
  entity: string;
  entityName: string;
  newEntity: boolean;
  busy: boolean;
  entries: Entry[];
  days: string[];
  domains: string[];
  exclude: string[];
  error: string;
}>();
const emit = defineEmits<{
  select: [entityId: string];
  "add-entry": [];
  learn: [period: HistoryPeriod, coverStart?: "open" | "close"];
  update: [entry: Entry];
  edit: [entry: Entry];
  close: [];
}>();
const { t } = useI18n();
const historySelection = ref("week");
const historyAmount = ref<number | string>(1);
const historyUnit = ref<HistoryUnit>("weeks");
const coverStart = ref<"open" | "close">("open");
const maxDays = computed(() =>
  props.hass ? maxHistoryDays(props.hass.config.time_zone) : 0,
);
const selectedHistoryPeriod = computed(() =>
  historyPeriod(
    historySelection.value,
    historyAmount.value,
    historyUnit.value,
    maxDays.value,
  ),
);
const entityEntries = computed(() =>
  props.entries.filter((item) => item.entity_id === props.entity),
);
function learn(): void {
  if (selectedHistoryPeriod.value)
    emit(
      "learn",
      selectedHistoryPeriod.value,
      props.entity.startsWith("cover.") ? coverStart.value : undefined,
    );
}
</script>

<template>
  <ModalDialog labelledby="schedule-dialog-title" @close="emit('close')">
    <h2 id="schedule-dialog-title">{{ t("device_schedule") }}</h2>
    <p v-if="error" class="notice error" role="alert">{{ error }}</p>
    <div class="row">
      <EntityPicker
        v-if="newEntity"
        :model-value="entity"
        :hass="hass"
        :label="t('device')"
        :domains="domains"
        :exclude="exclude"
        :disabled="busy"
        @update:model-value="emit('select', $event)"
      />
      <strong v-else>{{ entityName }}</strong>
      <button :disabled="!entity || busy" @click="emit('add-entry')">
        {{ t("add_entry") }}
      </button>
      <label>
        {{ t("history_period") }}
        <select v-model="historySelection" :disabled="busy">
          <option value="week">{{ t("history_week") }}</option>
          <option value="two_weeks">{{ t("history_two_weeks") }}</option>
          <option value="month">{{ t("history_month") }}</option>
          <option value="three_months">
            {{ t("history_three_months") }}
          </option>
          <option value="six_months">{{ t("history_six_months") }}</option>
          <option value="year">{{ t("history_year") }}</option>
          <option value="custom">{{ t("history_custom") }}</option>
        </select>
      </label>
      <label v-if="entity.startsWith('cover.')">
        {{ t("history_cover_start") }}
        <select v-model="coverStart" :disabled="busy">
          <option value="open">{{ t("cover_open") }}</option>
          <option value="close">{{ t("cover_close") }}</option>
        </select>
      </label>
      <template v-if="historySelection === 'custom'">
        <label>
          {{ t("history_amount") }}
          <input
            v-model.number="historyAmount"
            type="number"
            min="1"
            :max="
              historyUnit === 'days' ? maxDays : HISTORY_LIMITS[historyUnit]
            "
            :disabled="busy"
          />
        </label>
        <label>
          {{ t("history_unit") }}
          <select v-model="historyUnit" :disabled="busy">
            <option value="days">{{ t("history_unit_days") }}</option>
            <option value="weeks">{{ t("history_unit_weeks") }}</option>
            <option value="months">{{ t("history_unit_months") }}</option>
          </select>
        </label>
      </template>
      <button
        :disabled="!entity || busy || !selectedHistoryPeriod"
        @click="learn"
      >
        {{ t("learn") }}
      </button>
    </div>
    <p class="muted">{{ t("history_period_help") }}</p>
    <p class="muted">
      {{ t("calendar_help") }}
    </p>
    <p v-if="entity" class="notice" role="note">
      {{ t("automation_warning") }}
    </p>
    <DeviceCalendar
      v-if="entity"
      :entries="entityEntries"
      :days="days"
      @update="emit('update', $event)"
      @edit="emit('edit', $event)"
    />
    <p v-else>{{ t("choose_device") }}</p>
    <button @click="emit('close')">{{ t("close") }}</button>
  </ModalDialog>
</template>
