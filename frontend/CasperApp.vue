<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import ActivationPeriods from "./ActivationPeriods.vue";
import DeviceCalendar from "./DeviceCalendar.vue";
import EntityPicker from "./EntityPicker.vue";
import EntryEditor from "./EntryEditor.vue";
import ModalDialog from "./ModalDialog.vue";
import { entityLabels } from "./calendar-appearance";
import { calendarGroups, type CalendarGrouping } from "./calendar-groups";
import { groupProposals } from "./groups";
import { createId } from "./ha";
import {
  HISTORY_LIMITS,
  historyPeriod,
  maxHistoryDays,
  type HistoryUnit,
} from "./history-period";
import { MAX_DURATION, formatTime } from "./time";
import type {
  ControlWindow,
  Entry,
  HistoryResult,
  Label,
  PanelState,
  Plan,
} from "./types";

const props = defineProps<{ state: PanelState; iconUrl: string }>();
const { t } = useI18n();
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
const plan = ref<Plan | null>(null);
const entity = ref("");
const scheduleOpen = ref(false);
const newEntity = ref(false);
const grouping = ref<CalendarGrouping>("all");
const hiddenEntities = ref<string[]>([]);
const labelRegistry = ref<Label[] | null>(null);
const labelLoading = ref(false);
const labelError = ref("");
const draft = ref<Entry | null>(null);
const windowDraft = ref<ControlWindow | null>(null);
const windowError = ref("");
const historySelection = ref("week");
const historyAmount = ref<number | string>(1);
const historyUnit = ref<HistoryUnit>("weeks");
const maxDays = computed(() =>
  props.state.hass ? maxHistoryDays(props.state.hass.config.time_zone) : 0,
);
const selectedHistoryPeriod = computed(() =>
  historyPeriod(
    historySelection.value,
    historyAmount.value,
    historyUnit.value,
    maxDays.value,
  ),
);
const proposals = ref<HistoryResult | null>(null);
const selectedProposals = ref<string[]>([]);
const proposalGroups = computed(() =>
  groupProposals(proposals.value?.proposals ?? [], DAYS.value),
);
const busy = ref(false);
const error = ref("");
const dirty = ref(false);
let refreshTimer: ReturnType<typeof setInterval> | undefined;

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
const registryAvailable = computed(
  () =>
    !!props.state.hass?.entities &&
    !!props.state.hass?.devices &&
    !!props.state.hass?.areas,
);
const overviewGroups = computed(() =>
  plan.value && props.state.hass
    ? calendarGroups(
        plan.value.entries,
        props.state.hass,
        grouping.value,
        labelRegistry.value ?? [],
        t("group_unassigned"),
      )
    : [],
);

async function loadLabels(): Promise<void> {
  if (!props.state.hass || labelLoading.value) return;
  labelLoading.value = true;
  labelError.value = "";
  try {
    labelRegistry.value = await props.state.hass.callWS<Label[]>({
      type: "config/label_registry/list",
    });
  } catch (err) {
    console.error("CASPER could not load Home Assistant labels", err);
    labelError.value = t("labels_error");
  } finally {
    labelLoading.value = false;
  }
}
watch(grouping, (value) => {
  if (value === "label" && labelRegistry.value === null) void loadLabels();
});
watch(
  () => props.state.hass,
  (hass) => {
    if (
      hass &&
      grouping.value === "label" &&
      labelRegistry.value === null &&
      !labelError.value
    )
      void loadLabels();
  },
);
watch(
  () => plan.value?.entries.map((item) => item.entity_id) ?? [],
  (ids) => {
    const active = new Set(ids);
    hiddenEntities.value = hiddenEntities.value.filter((id) => active.has(id));
  },
);
function setVisibility(id: string, visible: boolean): void {
  hiddenEntities.value = visible
    ? hiddenEntities.value.filter((item) => item !== id)
    : [...new Set([...hiddenEntities.value, id])];
}

async function request<T>(
  type: string,
  extra: Record<string, unknown> = {},
): Promise<T> {
  if (!props.state.hass) throw new Error(t("not_connected"));
  return props.state.hass.callWS<T>({
    type: `casper_presence/${type}`,
    ...extra,
  });
}
function message(err: unknown): string {
  if (typeof err === "object" && err !== null && "message" in err) {
    const detail = String(err.message);
    if ("code" in err && typeof err.code === "string") {
      const key = {
        invalid_plan: "error_invalid_plan",
        not_ready: "error_not_ready",
        history_error: "error_history",
      }[err.code];
      if (key) return `${t(key)}: ${detail}`;
    }
    return detail;
  }
  return String(err);
}
async function load(): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  try {
    plan.value = await request<Plan>("get");
    error.value = "";
  } catch (err) {
    error.value = message(err);
  } finally {
    busy.value = false;
  }
}
watch(
  () => props.state.hass,
  (hass) => {
    if (hass && !plan.value && !busy.value && !error.value) void load();
  },
  { immediate: true },
);
onMounted(() => {
  refreshTimer = setInterval(() => {
    if (
      props.state.hass &&
      !dirty.value &&
      !draft.value &&
      !windowDraft.value &&
      !scheduleOpen.value &&
      !busy.value
    )
      void load();
  }, 60000);
});
onUnmounted(() => clearInterval(refreshTimer));

async function toggle(): Promise<void> {
  if (!plan.value) return;
  busy.value = true;
  try {
    const enabled = !plan.value.enabled;
    await request("set_enabled", { enabled });
    plan.value.enabled = enabled;
    error.value = "";
  } catch (err) {
    error.value = message(err);
  } finally {
    busy.value = false;
  }
}
async function toggleSchedule(): Promise<void> {
  if (!plan.value || busy.value) return;
  busy.value = true;
  try {
    const enabled = !plan.value.schedule_enabled;
    await request("set_schedule_enabled", { enabled });
    plan.value.schedule_enabled = enabled;
    error.value = "";
  } catch (err) {
    error.value = message(err);
  } finally {
    busy.value = false;
  }
}
async function save(): Promise<void> {
  if (!plan.value) return;
  busy.value = true;
  try {
    await request("save", {
      revision: plan.value.revision,
      entries: plan.value.entries,
      windows: plan.value.windows,
    });
    dirty.value = false;
    error.value = "";
    busy.value = false;
    await load();
  } catch (err) {
    error.value = message(err);
  } finally {
    busy.value = false;
  }
}
function discard(): void {
  dirty.value = false;
  draft.value = null;
  windowDraft.value = null;
  void load();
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
async function learn(): Promise<void> {
  if (!entity.value) return;
  if (!selectedHistoryPeriod.value) {
    error.value = t("invalid_history_period");
    return;
  }
  busy.value = true;
  try {
    proposals.value = await request<HistoryResult>("learn", {
      entity_id: entity.value,
      period: selectedHistoryPeriod.value,
    });
    selectedProposals.value = proposals.value.proposals.map((item) => item.id);
    error.value = "";
  } catch (err) {
    error.value = message(err);
  } finally {
    busy.value = false;
  }
}
function applyProposals(): void {
  if (!proposals.value || !plan.value) return;
  const chosen = proposals.value.proposals
    .filter((item) => selectedProposals.value.includes(item.id))
    .map(({ observed_days: _observed, total_days: _total, ...item }) => item);
  plan.value.entries.push(...chosen);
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
  <main v-if="!plan">
    <section>
      <h2>C.A.S.P.E.R.</h2>
      <template v-if="error">
        <p class="notice error" role="alert">{{ error }}</p>
        <button @click="load">{{ t("retry") }}</button>
      </template>
      <p v-else>{{ t("loading") }}</p>
    </section>
  </main>
  <template v-else>
    <header>
      <button v-if="state.narrow" :aria-label="t('menu')" @click="toggleMenu">
        ☰
      </button>
      <img :src="iconUrl" alt="" />
      <h1>C.A.S.P.E.R.</h1>
      <button
        class="primary"
        :disabled="busy"
        :aria-pressed="plan.enabled"
        @click="toggle"
      >
        {{ t(plan.enabled ? "disable" : "enable") }}
      </button>
    </header>
    <main>
      <p v-if="error" class="notice error" role="alert">{{ error }}</p>
      <p v-if="plan.last_error" class="notice error" role="status">
        {{ t("last_error", { error: plan.last_error }) }}
      </p>
      <div v-if="dirty" class="notice">
        {{ t("unsaved") }}
        <button class="primary" :disabled="busy" @click="save">
          {{ t("save") }}
        </button>
        <button :disabled="busy" @click="discard">
          {{ t("discard") }}
        </button>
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
      <ModalDialog
        v-if="scheduleOpen"
        labelledby="schedule-dialog-title"
        @close="scheduleOpen = false"
      >
        <h2 id="schedule-dialog-title">{{ t("device_schedule") }}</h2>
        <p v-if="error" class="notice error" role="alert">{{ error }}</p>
        <div class="row">
          <EntityPicker
            v-if="newEntity"
            :model-value="entity"
            :hass="state.hass"
            :label="t('device')"
            :domains="deviceDomains"
            :exclude="excludedEntities"
            :disabled="busy"
            @update:model-value="selectEntity"
          />
          <strong v-else>{{ name(entity) }}</strong>
          <button :disabled="!entity || busy" @click="newEntry">
            {{ t("add_entry") }}
          </button>
          <label>
            {{ t("history_period") }}
            <select v-model="historySelection" :disabled="busy">
              <option value="week">{{ t("history_week") }}</option>
              <option value="two_weeks">{{ t("history_two_weeks") }}</option>
              <option value="month">{{ t("history_month") }}</option>
              <option value="three_months">
                {{ t("history_three_months") }}
              </option>
              <option value="six_months">{{ t("history_six_months") }}</option>
              <option value="year">{{ t("history_year") }}</option>
              <option value="custom">{{ t("history_custom") }}</option>
            </select>
          </label>
          <template v-if="historySelection === 'custom'">
            <label>
              {{ t("history_amount") }}
              <input
                v-model.number="historyAmount"
                type="number"
                min="1"
                :max="
                  historyUnit === 'days' ? maxDays : HISTORY_LIMITS[historyUnit]
                "
                :disabled="busy"
              />
            </label>
            <label>
              {{ t("history_unit") }}
              <select v-model="historyUnit" :disabled="busy">
                <option value="days">{{ t("history_unit_days") }}</option>
                <option value="weeks">{{ t("history_unit_weeks") }}</option>
                <option value="months">{{ t("history_unit_months") }}</option>
              </select>
            </label>
          </template>
          <button
            :disabled="!entity || busy || !selectedHistoryPeriod"
            @click="learn"
          >
            {{ t("learn") }}
          </button>
        </div>
        <p class="muted">{{ t("history_period_help") }}</p>
        <p class="muted">
          {{ t("calendar_help") }}
        </p>
        <p v-if="entity" class="notice" role="note">
          {{ t("automation_warning") }}
        </p>
        <DeviceCalendar
          v-if="entity"
          :entries="plan.entries.filter((item) => item.entity_id === entity)"
          :days="DAYS"
          @update="updateEntry"
          @edit="draft = { ...$event }"
        />
        <p v-else>{{ t("choose_device") }}</p>
        <button @click="scheduleOpen = false">{{ t("close") }}</button>
      </ModalDialog>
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
      <ModalDialog
        v-if="proposals"
        labelledby="history-dialog-title"
        @close="proposals = null"
      >
        <h3 id="history-dialog-title">{{ t("history_title") }}</h3>
        <p v-if="proposals.entity_id" class="muted">
          {{ t("history_entity", { entity: proposals.entity_id }) }}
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
              <input
                v-model="selectedProposals"
                type="checkbox"
                :value="item.id"
              />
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
        <button v-if="proposals.proposals.length" @click="applyProposals">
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
        <button @click="proposals = null">{{ t("close") }}</button>
      </ModalDialog>
      <section>
        <h2>{{ t("overview_title") }}</h2>
        <p class="muted">{{ t("overview_help") }}</p>
        <button :disabled="busy" @click="openSchedule()">
          {{ t("add_entity") }}
        </button>
        <label v-if="plan.entries.length" class="grouping-control">
          {{ t("group_by") }}
          <select v-model="grouping">
            <option value="all">{{ t("group_all") }}</option>
            <option value="area">{{ t("group_area") }}</option>
            <option value="label">{{ t("group_label") }}</option>
          </select>
        </label>
        <button
          v-if="grouping === 'label' && labelRegistry && !labelError"
          :disabled="labelLoading"
          @click="loadLabels"
        >
          {{ t("labels_refresh") }}
        </button>
        <p
          v-if="grouping !== 'all' && !registryAvailable"
          class="notice"
          role="status"
        >
          {{ t("group_registry_unavailable") }}
        </p>
        <p
          v-else-if="grouping === 'label' && labelLoading"
          class="muted"
          role="status"
        >
          {{ t("labels_loading") }}
        </p>
        <div
          v-else-if="grouping === 'label' && labelError"
          class="notice error"
          role="alert"
        >
          {{ labelError }}
          <button @click="loadLabels">{{ t("retry") }}</button>
        </div>
        <template v-else-if="plan.entries.length">
          <div
            v-for="group in overviewGroups"
            :key="group.id"
            class="calendar-group"
          >
            <h3 v-if="grouping !== 'all'">{{ group.name }}</h3>
            <DeviceCalendar
              :entries="group.entries"
              :days="DAYS"
              :hass="state.hass"
              :hidden-entities="hiddenEntities"
              :entity-names="labels"
              show-entities
              @update="updateEntry"
              @edit="draft = { ...$event }"
              @add="addForEntity"
              @schedule="openSchedule"
              @visibility="setVisibility"
            />
          </div>
        </template>
        <p v-else class="muted">{{ t("overview_empty") }}</p>
      </section>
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
