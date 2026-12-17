<script setup lang="ts">
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import HaSelect from "./HaSelect.vue";
import ModalDialog from "./ModalDialog.vue";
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
const details = ref<Preview | null>(null);

watch(
  () => props.active,
  (active) => {
    if (!active) details.value = null;
  },
);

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
      <div v-if="items.length" class="preview">
        <table
          class="preview-table"
          role="table"
          :aria-label="t('tab_preview')"
        >
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">{{ t("device") }}</th>
              <th role="columnheader" scope="col">{{ t("preview_start") }}</th>
              <th role="columnheader" scope="col">{{ t("preview_end") }}</th>
              <th role="columnheader" scope="col">{{ t("preview_status") }}</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            <tr
              v-for="item in items"
              :key="`${item.entry_id}:${item.source_date}`"
              role="row"
            >
              <td class="preview-device" role="cell">
                <strong>{{ entityName(item.entity_id) }}</strong>
                <span class="preview-profile">
                  {{ t("profile") }}:
                  {{
                    plan.profiles.find(
                      (profile) => profile.id === item.profile_id,
                    )?.name ?? item.profile_id
                  }}
                </span>
              </td>
              <td class="preview-time" role="cell">
                <span class="preview-mobile-label" aria-hidden="true">{{
                  t("preview_start")
                }}</span>
                <span class="preview-time-value">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12h8m-3-3 3 3-3 3" />
                  </svg>
                  <time :datetime="item.start">
                    {{
                      new Date(item.start).toLocaleString(
                        hass?.language.replaceAll("_", "-"),
                        {
                          timeZone: hass?.config.time_zone,
                          dateStyle: "medium",
                          timeStyle: "short",
                        },
                      )
                    }}
                  </time>
                </span>
              </td>
              <td class="preview-time" role="cell">
                <span class="preview-mobile-label" aria-hidden="true">{{
                  t("preview_end")
                }}</span>
                <span class="preview-time-value">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <rect x="9" y="9" width="6" height="6" rx="1" />
                  </svg>
                  <time :datetime="item.end">
                    {{
                      new Date(item.end).toLocaleString(
                        hass?.language.replaceAll("_", "-"),
                        {
                          timeZone: hass?.config.time_zone,
                          dateStyle: "medium",
                          timeStyle: "short",
                        },
                      )
                    }}
                  </time>
                </span>
              </td>
              <td class="preview-status" role="cell">
                <div class="preview-status-content">
                  <span
                    class="preview-status-heading"
                    :class="{ 'is-selected': item.selected }"
                    role="img"
                    :aria-label="t(item.selected ? 'selected' : 'skipped')"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path v-if="item.selected" d="m8 12 3 3 5-6" />
                      <path v-else d="M8 12h8" />
                    </svg>
                  </span>
                  <span
                    v-for="reason in item.selected ? [] : item.skip_reasons"
                    :key="reason"
                    class="preview-reason"
                    role="img"
                    :aria-label="t(`skip_reason_${reason}`)"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <template v-if="reason === 'schedule_paused'">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M10 9v6m4-6v6" />
                      </template>
                      <template v-else-if="reason === 'no_activation_period'">
                        <rect x="4" y="5" width="16" height="15" rx="2" />
                        <path d="M8 3v4m8-4v4M4 10h16M8 14l8 3" />
                      </template>
                      <template v-else>
                        <rect x="4" y="4" width="16" height="16" rx="3" />
                        <path d="M8 8h.01M12 12h.01M16 16h.01" />
                      </template>
                    </svg>
                  </span>
                  <button
                    v-if="!item.selected"
                    type="button"
                    class="preview-info"
                    :aria-label="
                      t('preview_info_for', {
                        name: entityName(item.entity_id),
                      })
                    "
                    @click="details = item"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v5M12 8h.01" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else>{{ t("no_preview") }}</p>
    </template>
    <ModalDialog
      v-if="details"
      class="preview-details"
      labelledby="preview-details-title"
      @close="details = null"
    >
      <h3 id="preview-details-title">{{ t("preview_details") }}</h3>
      <p>{{ entityName(details.entity_id) }}: {{ t("skipped") }}</p>
      <ul class="preview-details-reasons">
        <li v-for="reason in details.skip_reasons" :key="reason">
          {{ t(`skip_reason_${reason}`) }}
        </li>
      </ul>
      <ha-button @click="details = null">{{ t("close") }}</ha-button>
    </ModalDialog>
  </section>
</template>
