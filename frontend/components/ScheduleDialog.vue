<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import DeviceCalendar from "./DeviceCalendar.vue";
import EntityPicker from "./EntityPicker.vue";
import HaSelect from "./HaSelect.vue";
import ModalDialog from "./ModalDialog.vue";
import { inputValue } from "../helpers/ha";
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
  "clear-entries": [];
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
const confirmClear = ref(false);
const coverSelection = computed({
  get: () => coverStart.value,
  set: (value: string) => {
    if (value === "open" || value === "close") coverStart.value = value;
  },
});
const unitSelection = computed({
  get: () => historyUnit.value,
  set: (value: string) => {
    if (value === "days" || value === "weeks" || value === "months")
      historyUnit.value = value;
  },
});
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
function setHistoryAmount(event: Event): void {
  const value = inputValue(event);
  historyAmount.value = value === "" ? "" : Number(value);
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
      <ha-icon-button
        class="icon-button"
        :label.prop="t('add_entry')"
        :disabled.prop="!entity || busy"
        @click="emit('add-entry')"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </ha-icon-button>
      <ha-icon-button
        class="icon-button"
        :label.prop="t('clear_entity_entries')"
        :disabled.prop="!entity || busy || !entityEntries.length"
        @click="confirmClear = true"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 10v7M14 10v7" />
        </svg>
      </ha-icon-button>
      <HaSelect
        v-model="historySelection"
        :hass="hass"
        :label="t('history_period')"
        :disabled="busy"
        :options="[
          { value: 'week', label: t('history_week') },
          { value: 'two_weeks', label: t('history_two_weeks') },
          { value: 'month', label: t('history_month') },
          { value: 'three_months', label: t('history_three_months') },
          { value: 'six_months', label: t('history_six_months') },
          { value: 'year', label: t('history_year') },
          { value: 'custom', label: t('history_custom') },
        ]"
      />
      <HaSelect
        v-if="entity.startsWith('cover.')"
        v-model="coverSelection"
        :hass="hass"
        :label="t('history_cover_start')"
        :disabled="busy"
        :options="[
          { value: 'open', label: t('cover_open') },
          { value: 'close', label: t('cover_close') },
        ]"
      />
      <template v-if="historySelection === 'custom'">
        <ha-input
          type="number"
          min="1"
          :label.prop="t('history_amount')"
          :value.prop="String(historyAmount)"
          :max.prop="
            historyUnit === 'days' ? maxDays : HISTORY_LIMITS[historyUnit]
          "
          :disabled.prop="busy"
          @input="setHistoryAmount"
        />
        <HaSelect
          v-model="unitSelection"
          :hass="hass"
          :label="t('history_unit')"
          :disabled="busy"
          :options="[
            { value: 'days', label: t('history_unit_days') },
            { value: 'weeks', label: t('history_unit_weeks') },
            { value: 'months', label: t('history_unit_months') },
          ]"
        />
      </template>
      <ha-icon-button
        class="icon-button"
        :label.prop="t('learn')"
        :disabled.prop="!entity || busy || !selectedHistoryPeriod"
        @click="learn"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 4v4h4M12 7v5l3 2" />
        </svg>
      </ha-icon-button>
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
    <ha-button appearance="plain" @click="emit('close')">{{
      t("close")
    }}</ha-button>
    <ModalDialog
      v-if="confirmClear"
      labelledby="clear-entries-title"
      @close="confirmClear = false"
    >
      <h3 id="clear-entries-title">{{ t("clear_entity_entries") }}</h3>
      <p>{{ t("clear_entity_entries_confirm", { name: entityName }) }}</p>
      <div class="row">
        <ha-button
          variant="danger"
          appearance="accent"
          @click="
            emit('clear-entries');
            confirmClear = false;
          "
        >
          {{ t("delete") }}
        </ha-button>
        <ha-button appearance="plain" @click="confirmClear = false">{{
          t("cancel")
        }}</ha-button>
      </div>
    </ModalDialog>
  </ModalDialog>
</template>
