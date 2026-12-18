<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import HaSelect from "./HaSelect.vue";
import type { HomeAssistant } from "../types";

interface LogEntry {
  when: number;
  entity_id: string;
  message: string;
}

const props = defineProps<{
  hass: HomeAssistant | null;
  active: boolean;
  entityName: (id: string) => string;
  actionName: (action?: string) => string;
  formatError: (error: unknown) => string;
}>();
const { t } = useI18n();
const days = ref("7");
const entries = ref<LogEntry[]>([]);
const loading = ref(false);
const error = ref("");
const truncated = ref(false);
let requestId = 0;

async function load(): Promise<void> {
  const request = ++requestId;
  loading.value = true;
  error.value = "";
  try {
    if (!props.hass) throw new Error(t("not_connected"));
    const result = await props.hass.callWS<unknown>({
      type: "logbook/get_events",
      start_time: new Date(
        Date.now() - Number(days.value) * 86400000,
      ).toISOString(),
    });
    if (!Array.isArray(result)) throw new TypeError("Invalid logbook response");
    const matches: LogEntry[] = [];
    for (const item of result) {
      if (
        typeof item !== "object" ||
        item === null ||
        item.name !== "C.A.S.P.E.R."
      )
        continue;
      if (
        typeof item.when !== "number" ||
        !Number.isFinite(item.when) ||
        Number.isNaN(new Date(item.when * 1000).getTime()) ||
        typeof item.entity_id !== "string" ||
        typeof item.message !== "string"
      )
        throw new TypeError("Invalid CASPER logbook entry");
      matches.push({
        when: item.when,
        entity_id: item.entity_id,
        message: item.message,
      });
    }
    matches.sort((a, b) => b.when - a.when);
    if (request !== requestId) return;
    truncated.value = matches.length > 200;
    entries.value = matches.slice(0, 200);
  } catch (err) {
    if (request !== requestId) return;
    console.error("CASPER could not load the Home Assistant logbook", err);
    error.value = props.formatError(err) || t("log_unknown_error");
  } finally {
    if (request === requestId) loading.value = false;
  }
}

function describe(message: string): { text: string; success: boolean | null } {
  const match =
    /^(ran|could not run) the scheduled (start|end) action(?: \(([^)]+)\))?$/.exec(
      message,
    );
  if (!match) return { text: message, success: null };
  const phase = t(match[2] === "start" ? "action_start" : "action_end");
  const action = match[3]
    ? props.actionName(match[3]) || match[3]
    : t("log_action_unknown");
  return { text: [phase, action].join(" · "), success: match[1] === "ran" };
}
const displayedEntries = computed(() =>
  entries.value.map((entry) => ({
    ...entry,
    details: describe(entry.message),
  })),
);

watch(
  () => props.active,
  (active) => {
    if (active) void load();
  },
);
watch(days, () => {
  if (props.active) void load();
});
</script>

<template>
  <section class="log-history">
    <h2>{{ t("tab_history") }}</h2>
    <details class="log-help">
      <summary>{{ t("log_about") }}</summary>
      <p class="muted">{{ t("log_help") }}</p>
    </details>
    <div class="row period-controls">
      <HaSelect
        v-model="days"
        :hass="hass"
        :label="t('log_period')"
        :options="[
          { value: '7', label: t('log_seven_days') },
          { value: '30', label: t('log_thirty_days') },
        ]"
      />
      <ha-button :disabled="loading" @click="load">
        {{ t("log_refresh") }}
      </ha-button>
    </div>
    <p v-if="loading" role="status">{{ t("log_loading") }}</p>
    <p v-else-if="error" class="notice error" role="alert">
      {{ t("log_error", { error }) }}
      <ha-button @click="load">{{ t("retry") }}</ha-button>
    </p>
    <template v-else>
      <p v-if="truncated" class="muted">{{ t("log_limit") }}</p>
      <ul v-if="entries.length" class="list">
        <li
          v-for="(entry, index) in displayedEntries"
          :key="`${entry.when}:${entry.entity_id}:${index}`"
        >
          <span class="log-entry">
            <span
              v-if="entry.details.success !== null"
              class="log-result"
              :class="{ failed: !entry.details.success }"
              role="img"
              :aria-label="
                t(entry.details.success ? 'action_success' : 'action_failed')
              "
              :title="
                t(entry.details.success ? 'action_success' : 'action_failed')
              "
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path v-if="entry.details.success" d="m8 12 3 3 5-6" />
                <path v-else d="m9 9 6 6m0-6-6 6" />
              </svg>
            </span>
            <span
              ><strong>{{ entityName(entry.entity_id) }}</strong> ·
              {{ entry.details.text }}</span
            >
          </span>
          <time :datetime="new Date(entry.when * 1000).toISOString()">
            {{
              new Date(entry.when * 1000).toLocaleString(
                hass?.language.replaceAll("_", "-"),
                { timeZone: hass?.config.time_zone },
              )
            }}
          </time>
        </li>
      </ul>
      <p v-else>{{ t("log_empty") }}</p>
    </template>
  </section>
</template>
