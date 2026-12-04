<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { MAX_DURATION, formatTime, parseTime } from "./time";
import type { Entry, State } from "./types";

defineProps<{ name: string; days: string[]; scripts: State[] }>();
const draft = defineModel<Entry>("draft", { required: true });
const emit = defineEmits<{ apply: []; cancel: []; delete: [] }>();
const { t } = useI18n();

function setStart(item: Entry, event: Event): void {
  item.start = parseTime((event.target as HTMLInputElement).value) ?? -1;
}
</script>

<template>
  <div class="editor">
    <h3>{{ t("entry", { name }) }}</h3>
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
          <option value="power">{{ t("power_on") }}</option>
          <option
            v-if="draft.entity_id.startsWith('media_player.')"
            value="media"
          >
            {{ t("play_media") }}
          </option>
          <option value="script">{{ t("run_script") }}</option>
        </select>
      </label>
      <template v-if="draft.mode === 'media'">
        <label>{{ t("media_id") }} <input v-model="draft.media_id" /></label>
        <label
          >{{ t("media_type") }}
          <input v-model="draft.media_type" placeholder="video"
        /></label>
      </template>
      <label v-if="draft.mode === 'script'"
        >{{ t("script") }}
        <select v-model="draft.script">
          <option value="">{{ t("select") }}</option>
          <option
            v-for="script in scripts"
            :key="script.entity_id"
            :value="script.entity_id"
          >
            {{ script.attributes.friendly_name || script.entity_id }}
          </option>
        </select>
      </label>
      <label
        >{{ t("on_end") }}
        <select v-model="draft.end_action">
          <option value="off">{{ t("power_off") }}</option>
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
