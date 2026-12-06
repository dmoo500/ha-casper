<script setup lang="ts">
import { useI18n } from "vue-i18n";
import ModalDialog from "./ModalDialog.vue";
import type { ControlWindow } from "../types";

defineProps<{
  enabled: boolean;
  scheduleEnabled: boolean;
  busy: boolean;
  windows: ControlWindow[];
  timezone: string;
  error: string;
}>();
const draft = defineModel<ControlWindow | null>("draft", { required: true });
const emit = defineEmits<{
  add: [];
  edit: [window: ControlWindow];
  delete: [id: string];
  apply: [];
  cancel: [];
  toggleSchedule: [];
}>();
const { t } = useI18n();
</script>

<template>
  <section>
    <h2>{{ t(enabled ? "control_on" : "control_off") }}</h2>
    <button
      :aria-pressed="scheduleEnabled"
      :disabled="busy"
      @click="emit('toggleSchedule')"
    >
      {{ t(scheduleEnabled ? "schedule_disable" : "schedule_enable") }}
    </button>
    <p class="muted">
      {{ t(scheduleEnabled ? "schedule_on" : "schedule_off") }}
    </p>
    <p class="muted">{{ t("control_help") }}</p>
    <ul class="list">
      <li v-for="window in windows" :key="window.id">
        <span>
          {{ window.start.replace("T", " ") }} –
          {{ window.end.replace("T", " ") }}
          {{ window.enabled ? "" : t("inactive") }}
        </span>
        <button @click="emit('edit', window)">{{ t("edit") }}</button>
        <button class="danger" @click="emit('delete', window.id)">
          {{ t("delete") }}
        </button>
      </li>
    </ul>
    <button @click="emit('add')">{{ t("add_window") }}</button>
    <ModalDialog
      v-if="draft"
      labelledby="window-dialog-title"
      @close="emit('cancel')"
    >
      <h3 id="window-dialog-title">{{ t("edit_window") }}</h3>
      <p v-if="error" class="notice error" role="alert">{{ error }}</p>
      <p class="muted">{{ t("timezone", { zone: timezone }) }}</p>
      <div class="row">
        <label
          >{{ t("start") }} <input v-model="draft.start" type="datetime-local"
        /></label>
        <label
          >{{ t("end") }} <input v-model="draft.end" type="datetime-local"
        /></label>
        <label
          ><span>{{ t("active") }}</span
          ><input v-model="draft.enabled" type="checkbox"
        /></label>
        <button class="primary" @click="emit('apply')">{{ t("apply") }}</button>
        <button @click="emit('cancel')">{{ t("cancel") }}</button>
      </div>
    </ModalDialog>
  </section>
</template>
