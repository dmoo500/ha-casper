<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
import EntityPicker from "./EntityPicker.vue";
import HaSelect from "./HaSelect.vue";
import { checkedValue, eventValue, inputValue } from "../helpers/ha";
import {
  durationFields,
  durationMinutes,
  formatTime,
  parseTime,
} from "../helpers/time";
import type { Entry, HomeAssistant } from "../types";

defineProps<{ name: string; days: string[]; hass: HomeAssistant | null }>();
const draft = defineModel<Entry>("draft", { required: true });
const emit = defineEmits<{ apply: []; cancel: []; delete: [] }>();
const { t } = useI18n();
const probabilityError = ref(false);
const durationError = ref(false);
const actionErrors = reactive({
  mode: false,
  cover_start: false,
  end_action: false,
});
const actionError = computed(
  () =>
    actionErrors.mode ||
    actionErrors.end_action ||
    (draft.value.mode === "power" && actionErrors.cover_start),
);
const timeSelector = { time: { no_second: true } };
const durationSelector = {
  duration: { enable_day: true, enable_second: false },
};
const durationValue = ref(durationFields(draft.value.duration));
const weekday = computed({
  get: () => String(draft.value.day),
  set: (value: string) => {
    draft.value.day = Number(value);
  },
});
const coverStart = computed(() => draft.value.cover_start ?? "open");
const randomTiming = computed({
  get: () => draft.value.jitter > 0,
  set: (enabled: boolean) => {
    draft.value.jitter = enabled ? 5 : 0;
  },
});
const startSelector = computed(() => ({
  select: {
    mode: "dropdown",
    options: [
      {
        value: "power",
        label: t(
          draft.value.entity_id.startsWith("cover.")
            ? "cover_action"
            : "power_on",
        ),
      },
      ...(draft.value.entity_id.startsWith("media_player.")
        ? [{ value: "media", label: t("play_media") }]
        : []),
      { value: "script", label: t("run_script") },
    ],
  },
}));
const coverSelector = computed(() => ({
  select: {
    options: [
      { value: "open", label: t("cover_open") },
      { value: "close", label: t("cover_close") },
    ],
  },
}));
const endSelector = computed(() => ({
  select: {
    options: [
      {
        value: "off",
        label: t(
          draft.value.entity_id.startsWith("cover.")
            ? draft.value.mode === "power" && coverStart.value === "close"
              ? "cover_open"
              : "cover_close"
            : "power_off",
        ),
      },
      ...(draft.value.entity_id.startsWith("media_player.")
        ? [{ value: "stop", label: t("stop_media") }]
        : []),
      { value: "none", label: t("no_action") },
    ],
  },
}));
const probabilitySelector = computed(() => ({
  select: {
    mode: "dropdown",
    options: [
      { value: "100", label: t("probability_always") },
      { value: "90", label: t("probability_very_often") },
      { value: "75", label: t("probability_often") },
      { value: "50", label: t("probability_half") },
    ],
  },
}));

function setStart(event: Event): void {
  const value = eventValue(event);
  draft.value.start = typeof value === "string" ? (parseTime(value) ?? -1) : -1;
}
function setDuration(event: Event): void {
  const value = eventValue(event);
  const minutes = durationMinutes(value);
  durationError.value = minutes === null;
  if (minutes !== null) {
    draft.value.duration = minutes;
    durationValue.value = durationFields(minutes);
  }
}
function setAction(
  event: Event,
  field: "mode" | "cover_start" | "end_action",
): void {
  const value = eventValue(event);
  if (
    field === "mode" &&
    (value === "power" ||
      value === "script" ||
      (value === "media" && draft.value.entity_id.startsWith("media_player.")))
  ) {
    draft.value.mode = value;
  } else if (
    field === "cover_start" &&
    (value === "open" || value === "close")
  ) {
    draft.value.cover_start = value;
  } else if (
    field === "end_action" &&
    (value === "off" ||
      value === "none" ||
      (value === "stop" && draft.value.entity_id.startsWith("media_player.")))
  ) {
    draft.value.end_action = value;
  } else {
    console.error("CASPER received an invalid action selection", value);
    actionErrors[field] = true;
    return;
  }
  actionErrors[field] = false;
}
function setProbability(event: Event): void {
  const value = eventValue(event);
  if (value === "100" || value === "90" || value === "75" || value === "50") {
    draft.value.probability = Number(value);
    probabilityError.value = false;
  } else {
    console.error("CASPER received an invalid probability selection", value);
    probabilityError.value = true;
  }
}
</script>

<template>
  <div class="editor">
    <h3 id="entry-dialog-title">{{ t("entry", { name }) }}</h3>
    <div class="row">
      <HaSelect
        v-model="weekday"
        :hass="hass"
        :label="t('weekday')"
        :options="days.map((day, i) => ({ value: String(i), label: day }))"
      />
      <ha-selector
        v-if="hass"
        :hass.prop="hass"
        :selector.prop="timeSelector"
        :value.prop="draft.start >= 0 ? formatTime(draft.start) : undefined"
        :label.prop="t('start')"
        :required.prop="true"
        @value-changed="setStart"
      />
      <ha-selector
        v-if="hass"
        :hass.prop="hass"
        :selector.prop="durationSelector"
        :value.prop="durationValue"
        :label.prop="t('duration')"
        :required.prop="true"
        @value-changed="setDuration"
      />
      <p v-if="durationError" class="notice error" role="alert">
        {{ t("duration_error") }}
      </p>
      <ha-checkbox
        :checked.prop="randomTiming"
        @change="randomTiming = checkedValue($event)"
      >
        {{ t("random_timing") }}
      </ha-checkbox>
      <ha-selector
        v-if="hass"
        :hass.prop="hass"
        :selector.prop="probabilitySelector"
        :value.prop="String(draft.probability)"
        :label.prop="t('probability')"
        :required.prop="true"
        @value-changed="setProbability"
      />
      <p v-if="probabilityError" class="notice error" role="alert">
        {{ t("probability_error") }}
      </p>
      <ha-checkbox
        :checked.prop="draft.enabled"
        @change="draft.enabled = checkedValue($event)"
      >
        {{ t("active") }}
      </ha-checkbox>
    </div>
    <h3>{{ t("actions") }}</h3>
    <div class="row">
      <ha-selector
        v-if="hass"
        :hass.prop="hass"
        :selector.prop="startSelector"
        :value.prop="draft.mode"
        :label.prop="t('on_start')"
        :required.prop="true"
        @value-changed="setAction($event, 'mode')"
      />
      <ha-selector
        v-if="
          hass && draft.entity_id.startsWith('cover.') && draft.mode === 'power'
        "
        :hass.prop="hass"
        :selector.prop="coverSelector"
        :value.prop="coverStart"
        :label.prop="t('cover_start')"
        :required.prop="true"
        @value-changed="setAction($event, 'cover_start')"
      />
      <template v-if="draft.mode === 'media'">
        <ha-input
          :label.prop="t('media_id')"
          :value.prop="draft.media_id"
          @input="draft.media_id = inputValue($event)"
        />
        <ha-input
          :label.prop="t('media_type')"
          :value.prop="draft.media_type"
          placeholder="video"
          @input="draft.media_type = inputValue($event)"
        />
      </template>
      <EntityPicker
        v-if="draft.mode === 'script'"
        v-model="draft.script"
        :hass="hass"
        :label="t('script')"
        :domains="['script']"
      />
      <ha-selector
        v-if="hass"
        :hass.prop="hass"
        :selector.prop="endSelector"
        :value.prop="draft.end_action"
        :label.prop="t('on_end')"
        :required.prop="true"
        @value-changed="setAction($event, 'end_action')"
      />
      <p v-if="actionError" class="notice error" role="alert">
        {{ t("action_picker_error") }}
      </p>
      <ha-button
        appearance="accent"
        :disabled="!hass || actionError || probabilityError || durationError"
        @click="emit('apply')"
      >
        {{ t("apply") }}
      </ha-button>
      <ha-button appearance="plain" @click="emit('cancel')">{{
        t("cancel")
      }}</ha-button>
      <ha-button appearance="plain" variant="danger" @click="emit('delete')">{{
        t("delete")
      }}</ha-button>
    </div>
    <p class="muted">{{ t("jitter_help") }}</p>
  </div>
</template>
