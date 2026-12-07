<script setup lang="ts">
import { loadHaComponents } from "@kipk/load-ha-components";
import { computed, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import ModalDialog from "./ModalDialog.vue";
import { groupProposals } from "../helpers/groups";
import { checkedValue } from "../helpers/ha";
import { formatTime } from "../helpers/time";
import type { Entry, HistoryResult } from "../types";

const props = defineProps<{
  proposals: HistoryResult;
  entityName: string;
  days: string[];
  error: string;
}>();
const emit = defineEmits<{ apply: [entries: Entry[]]; close: [] }>();
const { t } = useI18n();
const selected = ref<string[]>([]);
const diagnosticsReady = ref(false);
const diagnosticsLoadError = ref(false);
async function loadDiagnosticsControl(): Promise<void> {
  diagnosticsLoadError.value = false;
  try {
    await loadHaComponents(["ha-textarea"]);
    diagnosticsReady.value = true;
  } catch (error) {
    console.error("CASPER could not load the Home Assistant text area", error);
    diagnosticsLoadError.value = true;
  }
}
onMounted(() => {
  if (props.proposals.diagnostics) void loadDiagnosticsControl();
});
watch(
  () => props.proposals,
  (value) => {
    selected.value = value.proposals.map((item) => item.id);
  },
  { immediate: true },
);
const proposalGroups = computed(() =>
  groupProposals(props.proposals.proposals, props.days),
);
function apply(): void {
  emit(
    "apply",
    props.proposals.proposals
      .filter((item) => selected.value.includes(item.id))
      .map(({ observed_days: _observed, total_days: _total, ...item }) => item),
  );
}
function setSelected(id: string, checked: boolean): void {
  selected.value = checked
    ? [...new Set([...selected.value, id])]
    : selected.value.filter((item) => item !== id);
}
</script>

<template>
  <ModalDialog labelledby="history-dialog-title" @close="emit('close')">
    <h3 id="history-dialog-title">{{ t("history_title") }}</h3>
    <p v-if="error" class="notice error" role="alert">{{ error }}</p>
    <p v-if="proposals.entity_id" class="muted" :title="proposals.entity_id">
      {{ t("history_entity", { entity: entityName }) }}
    </p>
    <p v-else class="notice error" role="alert">
      {{ t("history_entity_missing") }}
    </p>
    <p class="history-coverage">
      {{ t("history_usable_days", { days: proposals.usable_days }) }}
    </p>
    <p class="muted">{{ t("history_coverage") }}</p>
    <p v-if="proposals.partial_days" class="muted">
      {{ t("history_partial", { days: proposals.partial_days }) }}
    </p>
    <p class="muted">
      {{ t("history_help") }}
    </p>
    <div v-if="proposalGroups.length" class="proposal-groups">
      <fieldset
        v-for="group in proposalGroups"
        :key="group.day"
        class="proposal-group"
      >
        <legend>{{ group.label }}</legend>
        <ha-checkbox
          v-for="item in group.items"
          :key="item.id"
          class="proposal"
          :checked.prop="selected.includes(item.id)"
          @change="setSelected(item.id, checkedValue($event))"
        >
          <span class="proposal-content">
            <strong>
              {{ formatTime(item.start) }}–{{
                formatTime(item.start + item.duration)
              }}
              <span v-if="item.start + item.duration >= 1440" class="muted">
                {{ t("next_day") }}
              </span>
            </strong>
            <span class="muted">
              <template v-if="item.entity_id.startsWith('cover.')">
                {{
                  t(item.cover_start === "close" ? "cover_close" : "cover_open")
                }}
                →
                {{
                  t(item.cover_start === "close" ? "cover_open" : "cover_close")
                }}
                ·
              </template>
              {{
                t("history_probability", {
                  probability: item.probability,
                })
              }}
              ·
              {{
                t("history_observed", {
                  observed: item.observed_days,
                  total: item.total_days,
                })
              }}
            </span>
          </span>
        </ha-checkbox>
      </fieldset>
    </div>
    <p v-if="!proposals.proposals.length">{{ t("no_history") }}</p>
    <details>
      <summary>{{ t("history_diagnostics") }}</summary>
      <p class="muted">{{ t("history_diagnostics_help") }}</p>
      <ha-textarea
        v-if="proposals.diagnostics && diagnosticsReady"
        class="history-diagnostics"
        :label.prop="t('history_diagnostics')"
        :value.prop="JSON.stringify(proposals.diagnostics, null, 2)"
        rows="8"
        readonly
      />
      <template v-else-if="proposals.diagnostics">
        <p v-if="diagnosticsLoadError" class="notice error" role="alert">
          {{ t("diagnostics_control_error") }}
          <ha-button @click="loadDiagnosticsControl">{{
            t("retry")
          }}</ha-button>
        </p>
        <textarea
          class="history-diagnostics"
          :aria-label="t('history_diagnostics')"
          :value="JSON.stringify(proposals.diagnostics, null, 2)"
          rows="8"
          readonly
        ></textarea>
      </template>
      <p v-else role="alert">{{ t("history_diagnostics_missing") }}</p>
    </details>
    <div class="row history-actions">
      <ha-button
        v-if="proposals.proposals.length"
        appearance="accent"
        @click="apply"
      >
        {{ t("apply_selected") }}
      </ha-button>
      <ha-button appearance="plain" @click="emit('close')">{{
        t("close")
      }}</ha-button>
    </div>
  </ModalDialog>
</template>
