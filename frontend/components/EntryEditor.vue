<script setup lang="ts">
import { loadHaComponents } from "@kipk/load-ha-components";
import { computed, onMounted, reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
import EntityPicker from "./EntityPicker.vue";
import { MAX_DURATION, formatTime, parseTime } from "../helpers/time";
import type { Entry, HomeAssistant } from "../types";

defineProps<{ name: string; days: string[]; hass: HomeAssistant | null }>();
const draft = defineModel<Entry>("draft", { required: true });
const emit = defineEmits<{ apply: []; cancel: []; delete: [] }>();
const { t } = useI18n();
const timeReady = ref(false);
const timeError = ref(false);
const probabilityError = ref(false);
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
const coverStart = computed({
  get: () => draft.value.cover_start ?? "open",
  set: (value: "open" | "close") => {
    draft.value.cover_start = value;
  },
});
const randomTiming = computed({
  get: () => draft.value.jitter > 0,
  set: (enabled: boolean) => {
    draft.value.jitter = enabled ? 5 : 0;
  },
});
const startSelector = computed(() => ({
  select: {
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
    options: [
      { value: "100", label: t("probability_always") },
      { value: "90", label: t("probability_very_often") },
      { value: "75", label: t("probability_often") },
      { value: "50", label: t("probability_half") },
    ],
  },
}));

async function loadTimeSelector(): Promise<void> {
  timeError.value = false;
  try {
    await loadHaComponents(["ha-selector"]);
    timeReady.value = true;
  } catch (error) {
    console.error(
      "CASPER could not load the Home Assistant time selector",
      error,
    );
    timeError.value = true;
  }
}
function setStart(event: Event): void {
  const value = event instanceof CustomEvent ? event.detail?.value : undefined;
  draft.value.start = typeof value === "string" ? (parseTime(value) ?? -1) : -1;
}
function setAction(
  event: Event,
  field: "mode" | "cover_start" | "end_action",
): void {
  const value = event instanceof CustomEvent ? event.detail?.value : undefined;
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
  const value = event instanceof CustomEvent ? event.detail?.value : undefined;
  if (value === "100" || value === "90" || value === "75" || value === "50") {
    draft.value.probability = Number(value);
    probabilityError.value = false;
  } else {
    console.error("CASPER received an invalid probability selection", value);
    probabilityError.value = true;
  }
}
onMounted(loadTimeSelector);
</script>

<template>
  <div class="editor">
    <h3 id="entry-dialog-title">{{ t("entry", { name }) }}</h3>
    <div class="row">
      <label
        >{{ t("weekday") }}
        <select v-model.number="draft.day">
          <option v-for="(day, i) in days" :key="day" :value="i">
            {{ day }}
          </option>
        </select>
      </label>
      <ha-selector
        v-if="timeReady && hass"
        :hass.prop="hass"
        :selector.prop="timeSelector"
        :value.prop="draft.start >= 0 ? formatTime(draft.start) : undefined"
        :label.prop="t('start')"
        :required.prop="true"
        @value-changed="setStart"
      />
      <div v-if="timeError" role="alert">
        {{ t("time_picker_error") }}
        <button @click="loadTimeSelector">{{ t("retry") }}</button>
      </div>
      <label
        >{{ t("duration") }}
        <input
          v-model.number="draft.duration"
          type="number"
          min="1"
          :max="MAX_DURATION"
        />
      </label>
      <label>
        <span>{{ t("random_timing") }}</span>
        <input v-model="randomTiming" type="checkbox" />
      </label>
      <ha-selector
        v-if="timeReady && hass"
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
      <label
        ><span>{{ t("active") }}</span
        ><input v-model="draft.enabled" type="checkbox"
      /></label>
    </div>
    <h3>{{ t("actions") }}</h3>
    <div class="row">
      <ha-selector
        v-if="timeReady && hass"
        :hass.prop="hass"
        :selector.prop="startSelector"
        :value.prop="draft.mode"
        :label.prop="t('on_start')"
        :required.prop="true"
        @value-changed="setAction($event, 'mode')"
      />
      <ha-selector
        v-if="
          timeReady &&
          hass &&
          draft.entity_id.startsWith('cover.') &&
          draft.mode === 'power'
        "
        :hass.prop="hass"
        :selector.prop="coverSelector"
        :value.prop="coverStart"
        :label.prop="t('cover_start')"
        :required.prop="true"
        @value-changed="setAction($event, 'cover_start')"
      />
      <template v-if="draft.mode === 'media'">
        <label>{{ t("media_id") }} <input v-model="draft.media_id" /></label>
        <label
          >{{ t("media_type") }}
          <input v-model="draft.media_type" placeholder="video"
        /></label>
      </template>
      <EntityPicker
        v-if="draft.mode === 'script'"
        v-model="draft.script"
        :hass="hass"
        :label="t('script')"
        :domains="['script']"
      />
      <ha-selector
        v-if="timeReady && hass"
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
      <button
        class="primary"
        :disabled="!timeReady || !hass || actionError || probabilityError"
        @click="emit('apply')"
      >
        {{ t("apply") }}
      </button>
      <button @click="emit('cancel')">{{ t("cancel") }}</button>
      <button class="danger" @click="emit('delete')">{{ t("delete") }}</button>
    </div>
    <p class="muted">{{ t("jitter_help") }}</p>
  </div>
</template>
