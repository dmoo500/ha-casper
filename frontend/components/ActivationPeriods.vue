<script setup lang="ts">
import { useI18n } from "vue-i18n";
import ModalDialog from "./ModalDialog.vue";
import { checkedValue, inputValue } from "../helpers/ha";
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
    <ha-button
      :aria-pressed="scheduleEnabled"
      :disabled="busy"
      @click="emit('toggleSchedule')"
    >
      {{ t(scheduleEnabled ? "schedule_disable" : "schedule_enable") }}
    </ha-button>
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
        <ha-button appearance="plain" @click="emit('edit', window)">{{
          t("edit")
        }}</ha-button>
        <ha-button
          appearance="plain"
          variant="danger"
          @click="emit('delete', window.id)"
        >
          {{ t("delete") }}
        </ha-button>
      </li>
    </ul>
    <ha-button @click="emit('add')">{{ t("add_window") }}</ha-button>
    <ModalDialog
      v-if="draft"
      labelledby="window-dialog-title"
      @close="emit('cancel')"
    >
      <h3 id="window-dialog-title">{{ t("edit_window") }}</h3>
      <p v-if="error" class="notice error" role="alert">{{ error }}</p>
      <p class="muted">{{ t("timezone", { zone: timezone }) }}</p>
      <div class="row">
        <ha-input
          type="datetime-local"
          :label.prop="t('start')"
          :value.prop="draft.start"
          @input="draft.start = inputValue($event)"
        />
        <ha-input
          type="datetime-local"
          :label.prop="t('end')"
          :value.prop="draft.end"
          @input="draft.end = inputValue($event)"
        />
        <ha-checkbox
          :checked.prop="draft.enabled"
          @change="draft.enabled = checkedValue($event)"
        >
          {{ t("active") }}
        </ha-checkbox>
        <ha-button appearance="accent" @click="emit('apply')">{{
          t("apply")
        }}</ha-button>
        <ha-button appearance="plain" @click="emit('cancel')">{{
          t("cancel")
        }}</ha-button>
      </div>
    </ModalDialog>
  </section>
</template>
