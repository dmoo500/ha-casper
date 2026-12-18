<script setup lang="ts">
import { loadHaComponents } from "@kipk/load-ha-components";
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import ActivationPeriods from "./ActivationPeriods.vue";
import DashboardSummary from "./DashboardSummary.vue";
import EntryEditor from "./EntryEditor.vue";
import HistoryDialog from "./HistoryDialog.vue";
import HaSelect from "./HaSelect.vue";
import LogHistory from "./LogHistory.vue";
import ModalDialog from "./ModalDialog.vue";
import OverviewSection from "./OverviewSection.vue";
import PreviewList from "./PreviewList.vue";
import ScheduleDialog from "./ScheduleDialog.vue";
import { entityLabels } from "../helpers/calendar-appearance";
import { usePlan } from "../composables/usePlan";
import { checkedValue, createId, inputValue } from "../helpers/ha";
import { mergeHistoryEntries } from "../helpers/history-merge";
import type { HistoryPeriod } from "../helpers/history-period";
import { MAX_DURATION } from "../helpers/time";
import {
  DEFAULT_PROFILE_ID,
  type ControlWindow,
  type Entry,
  type HistoryResult,
  type PanelState,
} from "../types";

const props = defineProps<{ state: PanelState; iconUrl: string }>();
const { t } = useI18n();
const tabs = ["planning", "preview", "history"] as const;
const activeTab = ref<(typeof tabs)[number]>("planning");
const tablist = ref<HTMLElement | null>(null);
function openPreview(): void {
  activeTab.value = "preview";
  void nextTick(() =>
    tablist.value
      ?.querySelector<HTMLButtonElement>("#casper-preview-tab")
      ?.focus(),
  );
}
function navigateTabs(event: KeyboardEvent): void {
  const tablist = event.currentTarget as HTMLElement;
  if (event.key === "Home") activeTab.value = "planning";
  else if (event.key === "End") activeTab.value = "history";
  else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    const offset = event.key === "ArrowRight" ? 1 : -1;
    activeTab.value =
      tabs[
        (tabs.indexOf(activeTab.value) + offset + tabs.length) % tabs.length
      ]!;
  } else return;
  event.preventDefault();
  void nextTick(() =>
    tablist
      .querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')
      ?.focus(),
  );
}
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
const selectedProfile = ref(DEFAULT_PROFILE_ID);
const profileDialog = ref<"new" | "rename" | "delete" | null>(null);
const profileName = ref("");
const copyProfile = ref(false);
const profileError = ref("");
const {
  plan,
  busy,
  error,
  dirty,
  cancelActiveProfileEntities,
  request,
  message,
  load,
  save,
  toggleSchedule,
} = usePlan(
  props.state,
  (key) => t(key),
  () =>
    !!draft.value ||
    !!windowDraft.value ||
    scheduleOpen.value ||
    !!profileDialog.value,
);

watch(
  () => plan.value?.profiles,
  (profiles) => {
    if (
      profiles?.length &&
      !profiles.some((profile) => profile.id === selectedProfile.value)
    ) {
      selectedProfile.value = profiles[0]!.id;
    }
  },
  { immediate: true },
);
const profileEntries = computed<Entry[]>({
  get: () =>
    (plan.value?.entries ?? []).filter(
      (entry) =>
        (entry.profile_id ?? DEFAULT_PROFILE_ID) === selectedProfile.value,
    ),
  set: (entries) => {
    if (!plan.value) return;
    plan.value.entries = [
      ...plan.value.entries.filter(
        (entry) =>
          (entry.profile_id ?? DEFAULT_PROFILE_ID) !== selectedProfile.value,
      ),
      ...entries.map((entry) => ({
        ...entry,
        profile_id: selectedProfile.value,
      })),
    ];
  },
});
const profileOptions = computed(() =>
  (plan.value?.profiles ?? []).map((profile) => ({
    value: profile.id,
    label: profile.name,
  })),
);
const profileUsed = computed(
  () =>
    plan.value?.windows.some(
      (window) =>
        (window.profile_id ?? DEFAULT_PROFILE_ID) === selectedProfile.value,
    ) ?? false,
);
function openProfileDialog(mode: "new" | "rename" | "delete"): void {
  profileName.value =
    mode === "rename"
      ? (plan.value?.profiles.find(
          (profile) => profile.id === selectedProfile.value,
        )?.name ?? "")
      : "";
  copyProfile.value = false;
  profileError.value = "";
  profileDialog.value = mode;
}
function applyProfile(): void {
  if (!plan.value || !profileDialog.value) return;
  const mode = profileDialog.value;
  if (mode === "delete") {
    if (profileUsed.value || plan.value.profiles.length <= 1) {
      profileError.value = t("profile_delete_blocked");
      return;
    }
    const removed = selectedProfile.value;
    plan.value.entries = plan.value.entries.filter(
      (entry) => (entry.profile_id ?? DEFAULT_PROFILE_ID) !== removed,
    );
    plan.value.profiles = plan.value.profiles.filter(
      (profile) => profile.id !== removed,
    );
    selectedProfile.value = plan.value.profiles[0]!.id;
  } else {
    const name = profileName.value.trim();
    if (
      !name ||
      name.length > 100 ||
      plan.value.profiles.some(
        (profile) =>
          profile.id !== (mode === "rename" ? selectedProfile.value : "") &&
          profile.name.toLocaleLowerCase() === name.toLocaleLowerCase(),
      )
    ) {
      profileError.value = t("profile_name_error");
      return;
    }
    if (mode === "new") {
      if (plan.value.profiles.length >= 100) {
        profileError.value = t("profile_limit");
        return;
      }
      try {
        const id = createId();
        if (
          copyProfile.value &&
          plan.value.entries.length + profileEntries.value.length > 2000
        ) {
          profileError.value = t("profile_entries_limit");
          return;
        }
        const copied = copyProfile.value
          ? profileEntries.value.map((entry) => ({
              ...entry,
              id: createId(),
              profile_id: id,
            }))
          : [];
        plan.value.entries.push(...copied);
        plan.value.profiles.push({ id, name });
        selectedProfile.value = id;
      } catch (err) {
        profileError.value = message(err);
        return;
      }
    } else {
      const profile = plan.value.profiles.find(
        (item) => item.id === selectedProfile.value,
      );
      if (!profile) return;
      profile.name = name;
    }
  }
  dirty.value = true;
  profileDialog.value = null;
}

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
      ? profileEntries.value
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
    cancelActiveProfileEntities.value = [];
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
  profileEntries.value = [
    ...profileEntries.value.filter((entry) => entry.id !== item.id),
    { ...item },
  ];
  draft.value = null;
  error.value = "";
  dirty.value = true;
}
function deleteEntry(id: string): void {
  if (!plan.value) return;
  profileEntries.value = profileEntries.value.filter(
    (entry) => entry.id !== id,
  );
  draft.value = null;
  dirty.value = true;
}
function clearEntityEntries(): void {
  if (!plan.value || !entity.value) return;
  const removed = profileEntries.value.filter(
    (item) => item.entity_id === entity.value,
  );
  const entries = profileEntries.value.filter(
    (item) => item.entity_id !== entity.value,
  );
  if (!removed.length) return;
  profileEntries.value = entries;
  if (
    !cancelActiveProfileEntities.value.some(
      (item) =>
        item.profile_id === selectedProfile.value &&
        item.entity_id === entity.value,
    )
  ) {
    cancelActiveProfileEntities.value.push({
      profile_id: selectedProfile.value,
      entity_id: entity.value,
    });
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
    profile_id: selectedProfile.value,
  };
}
function editWindow(item: ControlWindow): void {
  windowError.value = "";
  windowDraft.value = {
    ...item,
    profile_id: item.profile_id ?? DEFAULT_PROFILE_ID,
  };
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
    profileEntries.value = mergeHistoryEntries(profileEntries.value, chosen);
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
  profileEntries.value = profileEntries.value.map((item) =>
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
      <DashboardSummary
        :plan="plan"
        :dirty="dirty"
        @open-preview="openPreview"
      />
      <nav
        ref="tablist"
        class="panel-tabs"
        role="tablist"
        :aria-label="t('tabs_label')"
        @keydown="navigateTabs"
      >
        <button
          v-for="tab in tabs"
          :id="`casper-${tab}-tab`"
          :key="tab"
          type="button"
          role="tab"
          :aria-controls="`casper-${tab}`"
          :aria-selected="activeTab === tab"
          :tabindex="activeTab === tab ? 0 : -1"
          @click="activeTab = tab"
        >
          {{ t(`tab_${tab}`) }}
        </button>
      </nav>
      <div
        v-show="activeTab === 'preview'"
        id="casper-preview"
        role="tabpanel"
        aria-labelledby="casper-preview-tab"
        tabindex="0"
      >
        <PreviewList
          :plan="plan"
          :dirty="dirty"
          :active="activeTab === 'preview'"
          :hass="state.hass"
          :entity-name="name"
          :format-error="message"
        />
      </div>
      <div
        v-show="activeTab === 'planning'"
        id="casper-planning"
        role="tabpanel"
        aria-labelledby="casper-planning-tab"
        tabindex="0"
      >
        <ActivationPeriods
          v-model:draft="windowDraft"
          :schedule-enabled="plan.schedule_enabled"
          :busy="busy"
          :windows="plan.windows"
          :profiles="plan.profiles"
          :hass="state.hass"
          :timezone="state.hass?.config.time_zone ?? ''"
          :error="windowError"
          @add="newWindow"
          @edit="editWindow"
          @delete="deleteWindow"
          @apply="applyWindow"
          @cancel="cancelWindow"
          @toggle-schedule="toggleSchedule"
        />
        <section>
          <h2>{{ t("profiles") }}</h2>
          <p class="muted">{{ t("profiles_help") }}</p>
          <HaSelect
            v-model="selectedProfile"
            :hass="state.hass"
            :label="t('edit_profile')"
            :options="profileOptions"
          />
          <div class="row profile-actions">
            <ha-button @click="openProfileDialog('new')">{{
              t("profile_new")
            }}</ha-button>
            <ha-button @click="openProfileDialog('rename')">{{
              t("profile_rename")
            }}</ha-button>
            <ha-button
              variant="danger"
              :disabled="profileUsed || plan.profiles.length <= 1"
              @click="openProfileDialog('delete')"
              >{{ t("profile_delete") }}</ha-button
            >
          </div>
          <p v-if="profileUsed || plan.profiles.length <= 1" class="muted">
            {{ t("profile_delete_blocked") }}
          </p>
        </section>
        <ModalDialog
          v-if="profileDialog"
          labelledby="profile-dialog-title"
          @close="profileDialog = null"
        >
          <h3 id="profile-dialog-title">
            {{
              t(
                profileDialog === "new"
                  ? "profile_new"
                  : profileDialog === "rename"
                    ? "profile_rename"
                    : "profile_delete",
              )
            }}
          </h3>
          <p v-if="profileError" class="notice error" role="alert">
            {{ profileError }}
          </p>
          <template v-if="profileDialog !== 'delete'">
            <ha-input
              :label.prop="t('profile_name')"
              :value.prop="profileName"
              @input="profileName = inputValue($event)"
            />
            <ha-checkbox
              v-if="profileDialog === 'new'"
              :checked.prop="copyProfile"
              @change="copyProfile = checkedValue($event)"
              >{{ t("profile_copy") }}</ha-checkbox
            >
          </template>
          <p v-else>
            {{
              t("profile_delete_confirm", {
                name: plan.profiles.find(
                  (profile) => profile.id === selectedProfile,
                )?.name,
              })
            }}
          </p>
          <div class="row">
            <ha-button appearance="accent" @click="applyProfile">{{
              t(profileDialog === "delete" ? "delete" : "apply")
            }}</ha-button>
            <ha-button appearance="plain" @click="profileDialog = null">{{
              t("cancel")
            }}</ha-button>
          </div>
        </ModalDialog>
        <ScheduleDialog
          v-if="scheduleOpen"
          :hass="state.hass"
          :entity="entity"
          :entity-name="name(entity)"
          :new-entity="newEntity"
          :busy="busy"
          :entries="profileEntries"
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
          :entries="profileEntries"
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
      </div>
      <div
        v-show="activeTab === 'history'"
        id="casper-history"
        role="tabpanel"
        aria-labelledby="casper-history-tab"
        tabindex="0"
      >
        <LogHistory
          :hass="state.hass"
          :active="activeTab === 'history'"
          :entity-name="name"
          :action-name="actionName"
          :format-error="message"
        />
      </div>
    </main>
  </template>
</template>
