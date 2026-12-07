<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import ModalDialog from "./ModalDialog.vue";
import { groupProposals } from "../helpers/groups";
import { formatTime } from "../helpers/time";
import type { Entry, HistoryResult } from "../types";

const props = defineProps<{
  proposals: HistoryResult;
  entityName: string;
  days: string[];
}>();
const emit = defineEmits<{ apply: [entries: Entry[]]; close: [] }>();
const { t } = useI18n();
const selected = ref<string[]>([]);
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
</script>

<template>
  <ModalDialog labelledby="history-dialog-title" @close="emit('close')">
    <h3 id="history-dialog-title">{{ t("history_title") }}</h3>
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
        <label v-for="item in group.items" :key="item.id" class="proposal">
          <input v-model="selected" type="checkbox" :value="item.id" />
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
        </label>
      </fieldset>
    </div>
    <button v-if="proposals.proposals.length" @click="apply">
      {{ t("apply_selected") }}
    </button>
    <p v-else>{{ t("no_history") }}</p>
    <details>
      <summary>{{ t("history_diagnostics") }}</summary>
      <p class="muted">{{ t("history_diagnostics_help") }}</p>
      <textarea
        v-if="proposals.diagnostics"
        class="history-diagnostics"
        :aria-label="t('history_diagnostics')"
        :value="JSON.stringify(proposals.diagnostics, null, 2)"
        rows="8"
        readonly
      ></textarea>
      <p v-else role="alert">{{ t("history_diagnostics_missing") }}</p>
    </details>
    <button @click="emit('close')">{{ t("close") }}</button>
  </ModalDialog>
</template>
