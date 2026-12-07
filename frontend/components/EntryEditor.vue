<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import EntityPicker from "./EntityPicker.vue";
import { MAX_DURATION, formatTime, parseTime } from "../helpers/time";
import type { Entry, HomeAssistant } from "../types";

defineProps<{ name: string; days: string[]; hass: HomeAssistant | null }>();
const draft = defineModel<Entry>("draft", { required: true });
const emit = defineEmits<{ apply: []; cancel: []; delete: [] }>();
const { t } = useI18n();
const coverStart = computed({
  get: () => draft.value.cover_start ?? "open",
  set: (value: "open" | "close") => {
    draft.value.cover_start = value;
  },
});

function setStart(item: Entry, event: Event): void {
  item.start = parseTime((event.target as HTMLInputElement).value) ?? -1;
}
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
      <label
        >{{ t("start") }}
        <input
          type="time"
          :value="formatTime(draft.start)"
          @change="setStart(draft, $event)"
        />
      </label>
      <label
        >{{ t("duration") }}
        <input
          v-model.number="draft.duration"
          type="number"
          min="1"
          :max="MAX_DURATION"
        />
      </label>
      <button
        :aria-label="t('earlier')"
        @click="draft.start = Math.max(0, draft.start - 5)"
      >
        {{ t("start_minus") }}
      </button>
      <button
        :aria-label="t('later')"
        @click="draft.start = Math.min(1439, draft.start + 5)"
      >
        {{ t("start_plus") }}
      </button>
      <button
        :aria-label="t('shorter')"
        @click="draft.duration = Math.max(1, draft.duration - 5)"
      >
        {{ t("duration_minus") }}
      </button>
      <button
        :aria-label="t('longer')"
        @click="draft.duration = Math.min(MAX_DURATION, draft.duration + 5)"
      >
        {{ t("duration_plus") }}
      </button>
      <label
        >{{ t("jitter") }}
        <input v-model.number="draft.jitter" type="number" min="0" max="720" />
      </label>
      <button
        v-for="n in [0, 1, 3, 60]"
        :key="n"
        :aria-label="t('jitter_label', { minutes: n })"
        @click="draft.jitter = n"
      >
        ±{{ n }}
      </button>
      <label
        >{{ t("probability") }}
        <input
          v-model.number="draft.probability"
          type="number"
          min="0"
          max="100"
        />
      </label>
      <label
        ><span>{{ t("active") }}</span
        ><input v-model="draft.enabled" type="checkbox"
      /></label>
    </div>
    <h3>{{ t("actions") }}</h3>
    <div class="row">
      <label
        >{{ t("on_start") }}
        <select v-model="draft.mode">
          <option value="power">
            {{
              t(
                draft.entity_id.startsWith("cover.")
                  ? "cover_action"
                  : "power_on",
              )
            }}
          </option>
          <option
            v-if="draft.entity_id.startsWith('media_player.')"
            value="media"
          >
            {{ t("play_media") }}
          </option>
          <option value="script">{{ t("run_script") }}</option>
        </select>
      </label>
      <label
        v-if="draft.entity_id.startsWith('cover.') && draft.mode === 'power'"
      >
        {{ t("cover_start") }}
        <select v-model="coverStart">
          <option value="open">{{ t("cover_open") }}</option>
          <option value="close">{{ t("cover_close") }}</option>
        </select>
      </label>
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
      <label
        >{{ t("on_end") }}
        <select v-model="draft.end_action">
          <option value="off">
            {{
              t(
                draft.entity_id.startsWith("cover.")
                  ? draft.mode === "power" && coverStart === "close"
                    ? "cover_open"
                    : "cover_close"
                  : "power_off",
              )
            }}
          </option>
          <option
            v-if="draft.entity_id.startsWith('media_player.')"
            value="stop"
          >
            {{ t("stop_media") }}
          </option>
          <option value="none">{{ t("no_action") }}</option>
        </select>
      </label>
      <button class="primary" @click="emit('apply')">{{ t("apply") }}</button>
      <button @click="emit('cancel')">{{ t("cancel") }}</button>
      <button class="danger" @click="emit('delete')">{{ t("delete") }}</button>
    </div>
    <p class="muted">{{ t("jitter_help") }}</p>
  </div>
</template>
