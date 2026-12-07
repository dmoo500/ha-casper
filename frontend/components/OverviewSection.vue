<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import DeviceCalendar from "./DeviceCalendar.vue";
import HaSelect from "./HaSelect.vue";
import {
  calendarGroups,
  type CalendarGrouping,
} from "../helpers/calendar-groups";
import type { Entry, HomeAssistant, Label } from "../types";

const props = defineProps<{
  hass: HomeAssistant | null;
  entries: Entry[];
  days: string[];
  entityNames: ReadonlyMap<string, string>;
  busy: boolean;
  active: boolean;
}>();
const emit = defineEmits<{
  "add-entity": [];
  update: [entry: Entry];
  edit: [entry: Entry];
  add: [entityId: string];
  schedule: [entityId: string];
}>();
const { t } = useI18n();
const grouping = ref<CalendarGrouping>("all");
const groupingSelection = computed({
  get: () => grouping.value,
  set: (value: string) => {
    if (value === "all" || value === "area" || value === "label")
      grouping.value = value;
  },
});
const hiddenEntities = ref<string[]>([]);
const labelRegistry = ref<Label[] | null>(null);
const labelLoading = ref(false);
const labelError = ref("");
const now = ref(new Date());
let clockTimer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  clockTimer = setInterval(() => {
    now.value = new Date();
  }, 10000);
});
onUnmounted(() => {
  if (clockTimer) clearInterval(clockTimer);
});

const registryAvailable = computed(
  () => !!props.hass?.entities && !!props.hass?.devices && !!props.hass?.areas,
);
const overviewGroups = computed(() =>
  props.hass
    ? calendarGroups(
        props.entries,
        props.hass,
        grouping.value,
        labelRegistry.value ?? [],
        t("group_unassigned"),
      )
    : [],
);

async function loadLabels(): Promise<void> {
  if (!props.hass || labelLoading.value) return;
  labelLoading.value = true;
  labelError.value = "";
  try {
    labelRegistry.value = await props.hass.callWS<Label[]>({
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
  () => props.hass,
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
  () => props.entries.map((item) => item.entity_id),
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
</script>

<template>
  <section>
    <h2>{{ t("overview_title") }}</h2>
    <p class="muted">{{ t("overview_help") }}</p>
    <ha-button :disabled="busy" @click="emit('add-entity')">
      {{ t("add_entity") }}
    </ha-button>
    <HaSelect
      v-if="entries.length"
      v-model="groupingSelection"
      class="grouping-control"
      :hass="hass"
      :label="t('group_by')"
      :options="[
        { value: 'all', label: t('group_all') },
        { value: 'area', label: t('group_area') },
        { value: 'label', label: t('group_label') },
      ]"
    />
    <ha-button
      v-if="grouping === 'label' && labelRegistry && !labelError"
      :disabled="labelLoading"
      @click="loadLabels"
    >
      {{ t("labels_refresh") }}
    </ha-button>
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
      <ha-button @click="loadLabels">{{ t("retry") }}</ha-button>
    </div>
    <template v-else-if="entries.length">
      <div
        v-for="group in overviewGroups"
        :key="group.id"
        class="calendar-group"
      >
        <h3 v-if="grouping !== 'all'">{{ group.name }}</h3>
        <DeviceCalendar
          :entries="group.entries"
          :days="days"
          :hass="hass"
          :hidden-entities="hiddenEntities"
          :entity-names="entityNames"
          :active="active"
          :now="now"
          show-entities
          @update="emit('update', $event)"
          @edit="emit('edit', $event)"
          @add="emit('add', $event)"
          @schedule="emit('schedule', $event)"
          @visibility="setVisibility"
        />
      </div>
    </template>
    <p v-else class="muted">{{ t("overview_empty") }}</p>
  </section>
</template>
