<script setup lang="ts">
import { loadHaComponents } from "@kipk/load-ha-components";
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import ActivationPeriods from "./ActivationPeriods.vue";
import EntryEditor from "./EntryEditor.vue";
import HistoryDialog from "./HistoryDialog.vue";
import ModalDialog from "./ModalDialog.vue";
import OverviewSection from "./OverviewSection.vue";
import ScheduleDialog from "./ScheduleDialog.vue";
import { entityLabels } from "../helpers/calendar-appearance";
import { usePlan } from "../composables/usePlan";
import { createId } from "../helpers/ha";
import { mergeHistoryEntries } from "../helpers/history-merge";
import type { HistoryPeriod } from "../helpers/history-period";
import { MAX_DURATION } from "../helpers/time";
import type { ControlWindow, Entry, HistoryResult, PanelState } from "../types";

const props = defineProps<{ state: PanelState; iconUrl: string }>();
const { t } = useI18n();
const controlsReady = ref(false);
const controlsError = ref(false);
async function loadControls(): Promise<void> {
  controlsError.value = false;
  try {
    await loadHaComponents(
      ["ha-selector", "ha-checkbox", "ha-button", "ha-icon-button", "ha-input"],
      { discovery: "card" },
    );
    controlsReady.value = true;
  } catch (error) {
    console.error("CASPER could not load Home Assistant controls", error);
    controlsError.value = true;
  }
}
onMounted(loadControls);
const DAYS = computed(() =>
  [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ].map((day) => t(`days.${day}`)),
);
const allowed = new Set(["light", "switch", "cover", "media_player"]);
const deviceDomains = [...allowed];
const entity = ref("");
const scheduleOpen = ref(false);
const newEntity = ref(false);
const draft = ref<Entry | null>(null);
const windowDraft = ref<ControlWindow | null>(null);
const windowError = ref("");
const proposals = ref<HistoryResult | null>(null);
const historyError = ref("");
const {
  plan,
  busy,
  error,
  dirty,
  cancelActiveEntities,
  request,
  message,
  load,
  save,
  toggleSchedule,
} = usePlan(
  props.state,
  (key) => t(key),
  () => !!draft.value || !!windowDraft.value || scheduleOpen.value,
);

const labels = computed(() =>
  entityLabels(props.state.hass, [
    ...(plan.value?.entries.map((item) => item.entity_id) ?? []),
    ...(entity.value ? [entity.value] : []),
  ]),
);
function name(id: string): string {
  return (
    labels.value.get(id) ??
    props.state.hass?.states[id]?.attributes.friendly_name ??
    id
  );
}
function actionName(action?: string): string {
  const key = {
    "cover.open_cover": "action_open",
    "cover.close_cover": "action_close",
    "script.turn_on": "action_script",
    "media_player.play_media": "action_play",
    "media_player.media_stop": "action_stop",
  }[action ?? ""];
  if (key) return t(key);
  if (action?.endsWith(".turn_on")) return t("action_on");
  if (action?.endsWith(".turn_off")) return t("action_off");
  return "";
}
const excludedEntities = computed(() => [
  ...new Set([
    ...Object.values(props.state.hass?.states ?? {})
      .filter((state) => state.attributes.casper_control)
      .map((state) => state.entity_id),
    ...(newEntity.value
      ? (plan.value?.entries ?? [])
          .map((item) => item.entity_id)
          .filter((id) => id !== entity.value)
      : []),
  ]),
]);

async function discard(): Promise<void> {
  draft.value = null;
  windowDraft.value = null;
  if (await load()) {
    dirty.value = false;
    cancelActiveEntities.value = [];
  }
}
function newEntry(): void {
  if (!entity.value) return;
  let id: string;
  try {
    id = createId();
  } catch (err) {
    error.value = message(err);
    return;
  }
  draft.value = {
    id,
    entity_id: entity.value,
    day: 0,
    start: 420,
    duration: 60,
    jitter: 0,
    probability: 100,
    enabled: true,
    mode: "power",
    end_action: "off",
    script: "",
    media_id: "",
    media_type: "",
  };
}
function validInterval(item: Entry): boolean {
  return (
    Number.isInteger(item.start) &&
    item.start >= 0 &&
    item.start < 1440 &&
    Number.isInteger(item.duration) &&
    item.duration >= 1 &&
    item.duration <= MAX_DURATION
  );
}
function applyEntry(): void {
  const item = draft.value;
  if (!item || !plan.value) return;
  if (
    !validInterval(item) ||
    !Number.isInteger(item.jitter) ||
    item.jitter < 0 ||
    item.jitter > 720 ||
    !Number.isInteger(item.probability) ||
    item.probability < 0 ||
    item.probability > 100
  ) {
    error.value = t("invalid_entry");
    return;
  }
  if (item.mode === "media" && (!item.media_id || !item.media_type)) {
    error.value = t("invalid_media");
    return;
  }
  if (item.mode === "script" && !item.script) {
    error.value = t("invalid_script");
    return;
  }
  plan.value.entries = [
    ...plan.value.entries.filter((entry) => entry.id !== item.id),
    { ...item },
  ];
  draft.value = null;
  error.value = "";
  dirty.value = true;
}
function deleteEntry(id: string): void {
  if (!plan.value) return;
  plan.value.entries = plan.value.entries.filter((entry) => entry.id !== id);
  draft.value = null;
  dirty.value = true;
}
function clearEntityEntries(): void {
  if (!plan.value || !entity.value) return;
  const entries = plan.value.entries.filter(
    (item) => item.entity_id !== entity.value,
  );
  if (entries.length === plan.value.entries.length) return;
  plan.value.entries = entries;
  if (!cancelActiveEntities.value.includes(entity.value)) {
    cancelActiveEntities.value.push(entity.value);
  }
  dirty.value = true;
}
function newWindow(): void {
  let id: string;
  try {
    id = createId();
  } catch (err) {
    error.value = message(err);
    return;
  }
  windowError.value = "";
  windowDraft.value = {
    id,
    start: "",
    end: "",
    enabled: true,
  };
}
function editWindow(item: ControlWindow): void {
  windowError.value = "";
  windowDraft.value = { ...item };
}
function cancelWindow(): void {
  windowDraft.value = null;
  windowError.value = "";
}
function applyWindow(): void {
  const item = windowDraft.value;
  if (!item || !plan.value) return;
  if (!item.start || !item.end || item.end <= item.start) {
    windowError.value = t("invalid_window");
    return;
  }
  plan.value.windows = [
    ...plan.value.windows.filter((window) => window.id !== item.id),
    { ...item },
  ];
  cancelWindow();
  error.value = "";
  dirty.value = true;
}
function deleteWindow(id: string): void {
  if (!plan.value) return;
  plan.value.windows = plan.value.windows.filter((item) => item.id !== id);
  dirty.value = true;
}
async function learn(
  period: HistoryPeriod,
  coverStart?: "open" | "close",
): Promise<void> {
  if (!entity.value) return;
  busy.value = true;
  try {
    historyError.value = "";
    proposals.value = await request<HistoryResult>("learn", {
      entity_id: entity.value,
      period,
      ...(coverStart ? { cover_start: coverStart } : {}),
    });
    error.value = "";
  } catch (err) {
    error.value = message(err);
  } finally {
    busy.value = false;
  }
}
function applyProposals(chosen: Entry[]): void {
  if (!plan.value) return;
  try {
    plan.value.entries = mergeHistoryEntries(plan.value.entries, chosen);
  } catch (err) {
    if (!(err instanceof RangeError)) throw err;
    historyError.value = t("history_merge_error");
    return;
  }
  historyError.value = "";
  proposals.value = null;
  if (chosen.length) dirty.value = true;
}
function selectEntity(value: string): void {
  if (value === entity.value) return;
  entity.value = value;
  proposals.value = null;
  draft.value = null;
}

function openSchedule(id = ""): void {
  newEntity.value = !id;
  selectEntity(id);
  scheduleOpen.value = true;
}

function addForEntity(id: string): void {
  selectEntity(id);
  newEntry();
}

function updateEntry(updated: Entry): void {
  if (!plan.value) return;
  plan.value.entries = plan.value.entries.map((item) =>
    item.id === updated.id ? updated : item,
  );
  dirty.value = true;
}
function toggleMenu(event: Event): void {
  (event.currentTarget as HTMLElement).dispatchEvent(
    new Event("hass-toggle-menu", { bubbles: true, composed: true }),
  );
}
</script>

<template>
  <main v-if="!controlsReady">
    <section>
      <p v-if="controlsError" class="notice error" role="alert">
        {{ t("controls_error") }}
        <button @click="loadControls">{{ t("retry") }}</button>
      </p>
      <p v-else class="muted" role="status">{{ t("controls_loading") }}</p>
    </section>
  </main>
  <main v-else-if="!plan">
    <section>
      <h2>C.A.S.P.E.R.</h2>
      <template v-if="error">
        <p class="notice error" role="alert">{{ error }}</p>
        <ha-button @click="load">{{ t("retry") }}</ha-button>
      </template>
      <p v-else>{{ t("loading") }}</p>
    </section>
  </main>
  <template v-else>
    <header>
      <ha-icon-button
        v-if="state.narrow"
        class="icon-button"
        :label.prop="t('menu')"
        @click="toggleMenu"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </ha-icon-button>
      <img :src="iconUrl" alt="" />
      <h1>C.A.S.P.E.R.</h1>
      <span class="simulation-status" role="status">
        {{ t(plan.enabled ? "control_on" : "control_off") }}
      </span>
    </header>
    <main>
      <p v-if="error" class="notice error" role="alert">{{ error }}</p>
      <p v-if="plan.last_error" class="notice error" role="status">
        {{ t("last_error", { error: plan.last_error }) }}
      </p>
      <p v-if="plan.last_action" class="notice" role="status">
        {{
          t("last_action", {
            entity: name(plan.last_action.entity_id),
            phase: [
              t(
                plan.last_action.phase === "start"
                  ? "action_start"
                  : "action_end",
              ),
              actionName(plan.last_action.action),
            ]
              .filter(Boolean)
              .join(" – "),
            result: t(
              plan.last_action.result === "success"
                ? "action_success"
                : "action_failed",
            ),
            time: new Date(plan.last_action.time).toLocaleString(
              state.hass?.language.replaceAll("_", "-"),
              { timeZone: state.hass?.config.time_zone },
            ),
          })
        }}
      </p>
      <div v-if="dirty" class="notice">
        {{ t("unsaved") }}
        <ha-button appearance="accent" :disabled="busy" @click="save">
          {{ t("save") }}
        </ha-button>
        <ha-button appearance="plain" :disabled="busy" @click="discard">
          {{ t("discard") }}
        </ha-button>
      </div>
      <ActivationPeriods
        v-model:draft="windowDraft"
        :enabled="plan.enabled"
        :schedule-enabled="plan.schedule_enabled"
        :busy="busy"
        :windows="plan.windows"
        :timezone="state.hass?.config.time_zone ?? ''"
        :error="windowError"
        @add="newWindow"
        @edit="editWindow"
        @delete="deleteWindow"
        @apply="applyWindow"
        @cancel="cancelWindow"
        @toggle-schedule="toggleSchedule"
      />
      <ScheduleDialog
        v-if="scheduleOpen"
        :hass="state.hass"
        :entity="entity"
        :entity-name="name(entity)"
        :new-entity="newEntity"
        :busy="busy"
        :entries="plan.entries"
        :days="DAYS"
        :domains="deviceDomains"
        :exclude="excludedEntities"
        :error="error"
        @select="selectEntity"
        @add-entry="newEntry"
        @clear-entries="clearEntityEntries"
        @learn="learn"
        @update="updateEntry"
        @edit="draft = { ...$event }"
        @close="scheduleOpen = false"
      />
      <ModalDialog
        v-if="draft"
        labelledby="entry-dialog-title"
        @close="draft = null"
      >
        <p v-if="error" class="notice error" role="alert">{{ error }}</p>
        <EntryEditor
          v-model:draft="draft"
          :name="name(draft.entity_id)"
          :days="DAYS"
          :hass="state.hass"
          @apply="applyEntry"
          @cancel="draft = null"
          @delete="deleteEntry(draft.id)"
        />
      </ModalDialog>
      <HistoryDialog
        v-if="proposals"
        :proposals="proposals"
        :entity-name="proposals.entity_id ? name(proposals.entity_id) : ''"
        :days="DAYS"
        :error="historyError"
        @apply="applyProposals"
        @close="proposals = null"
      />
      <OverviewSection
        :hass="state.hass"
        :entries="plan.entries"
        :days="DAYS"
        :entity-names="labels"
        :busy="busy"
        :active="plan.enabled"
        @add-entity="openSchedule()"
        @update="updateEntry"
        @edit="draft = { ...$event }"
        @add="addForEntity"
        @schedule="openSchedule"
      />
      <section>
        <h2>{{ t("preview") }}</h2>
        <p v-if="dirty" class="muted">
          {{ t("saved_preview") }}
        </p>
        <ul class="list preview">
          <li
            v-for="item in plan.preview"
            :key="`${item.entry_id}:${item.source_date}`"
          >
            <span
              >{{ name(item.entity_id) }} ·
              {{
                new Date(item.start).toLocaleString(
                  state.hass?.language.replaceAll("_", "-"),
                  { timeZone: state.hass?.config.time_zone },
                )
              }}
              –
              {{
                new Date(item.end).toLocaleString(
                  state.hass?.language.replaceAll("_", "-"),
                  { timeZone: state.hass?.config.time_zone },
                )
              }}</span
            >
            <span>{{ t(item.selected ? "selected" : "skipped") }}</span>
          </li>
        </ul>
        <p v-if="!plan.preview.length">{{ t("no_preview") }}</p>
      </section>
    </main>
  </template>
</template>
