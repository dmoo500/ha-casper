<script setup lang="ts">
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import HaSelect from "./HaSelect.vue";
import type { HomeAssistant, Plan, Preview } from "../types";

const props = defineProps<{
  plan: Plan;
  dirty: boolean;
  active: boolean;
  hass: HomeAssistant | null;
  entityName: (id: string) => string;
  formatError: (error: unknown) => string;
}>();
const { t } = useI18n();
const days = ref("7");
const items = ref<Preview[]>([]);
const loading = ref(false);
const error = ref("");
const refresh = ref(0);

watch(
  [() => props.active, days, () => props.plan.preview, refresh],
  async ([active, period], _previous, onCleanup) => {
    let cancelled = false;
    onCleanup(() => {
      cancelled = true;
    });
    loading.value = false;
    error.value = "";
    if (!active) return;
    if (period === "7") {
      items.value = props.plan.preview;
      return;
    }
    loading.value = true;
    try {
      if (!props.hass) throw new Error(t("not_connected"));
      const result = await props.hass.callWS<Plan>({
        type: "casper_presence/get",
        preview_days: Number(period),
      });
      if (!Array.isArray(result.preview))
        throw new TypeError("Invalid preview response");
      if (!cancelled) items.value = result.preview;
    } catch (err) {
      if (!cancelled) {
        console.error("CASPER could not load the preview", err);
        error.value = props.formatError(err) || t("log_unknown_error");
      }
    } finally {
      if (!cancelled) loading.value = false;
    }
  },
  { immediate: true },
);
</script>

<template>
  <section>
    <h2>{{ t("tab_preview") }}</h2>
    <p class="muted">{{ t("dashboard_preview_note") }}</p>
    <p v-if="dirty" class="muted">{{ t("saved_preview") }}</p>
    <HaSelect
      v-model="days"
      class="period-controls"
      :hass="hass"
      :label="t('log_period')"
      :options="[
        { value: '7', label: t('preview_seven_days') },
        { value: '30', label: t('preview_thirty_days') },
      ]"
    />
    <p v-if="loading" role="status">{{ t("preview_loading") }}</p>
    <p v-else-if="error" class="notice error" role="alert">
      {{ t("preview_error", { error }) }}
      <ha-button @click="refresh++">{{ t("retry") }}</ha-button>
    </p>
    <template v-else>
      <ul v-if="items.length" class="list preview">
        <li v-for="item in items" :key="`${item.entry_id}:${item.source_date}`">
          <span>
            {{ entityName(item.entity_id) }} ·
            {{
              plan.profiles.find((profile) => profile.id === item.profile_id)
                ?.name
            }}
            · <span class="preview-start">{{ t("preview_start") }}</span>
            {{
              new Date(item.start).toLocaleString(
                hass?.language.replaceAll("_", "-"),
                { timeZone: hass?.config.time_zone },
              )
            }}
            – <span class="preview-end">{{ t("preview_end") }}</span>
            {{
              new Date(item.end).toLocaleString(
                hass?.language.replaceAll("_", "-"),
                { timeZone: hass?.config.time_zone },
              )
            }}
          </span>
          <span v-if="item.selected" class="preview-selected">{{
            t("selected")
          }}</span>
          <span v-else class="preview-skipped">
            {{ t("skipped") }}:
            {{
              item.skip_reasons
                .map((reason) => t(`skip_reason_${reason}`))
                .join(", ")
            }}
          </span>
        </li>
      </ul>
      <p v-else>{{ t("no_preview") }}</p>
    </template>
  </section>
</template>
