<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { Plan } from "../types";

const props = defineProps<{ plan: Plan; dirty: boolean }>();
const emit = defineEmits<{ openPreview: [] }>();
const { t } = useI18n();
const selectedCount = computed(
  () => props.plan.preview.filter((item) => item.selected).length,
);
</script>

<template>
  <section class="dashboard" aria-labelledby="dashboard-title">
    <div class="dashboard-hero">
      <div>
        <p class="dashboard-eyebrow">C.A.S.P.E.R.</p>
        <h2 id="dashboard-title">{{ t("dashboard_title") }}</h2>
        <p>{{ t("dashboard_intro") }}</p>
      </div>
      <div class="dashboard-hero-status" role="status">
        <span
          class="dashboard-status-dot"
          :class="{ active: plan.enabled }"
        ></span>
        {{ t(plan.enabled ? "control_on" : "control_off") }}
      </div>
    </div>
    <div class="dashboard-cards">
      <div class="dashboard-card dashboard-simulation">
        <h3>{{ t("dashboard_simulation") }}</h3>
        <strong>{{
          t(plan.enabled ? "dashboard_active" : "dashboard_inactive")
        }}</strong>
        <p>
          {{
            t(plan.enabled ? "dashboard_in_period" : "dashboard_outside_period")
          }}
        </p>
      </div>
      <div class="dashboard-card dashboard-schedule">
        <h3>{{ t("dashboard_schedule") }}</h3>
        <strong>{{
          t(plan.schedule_enabled ? "dashboard_enabled" : "dashboard_paused")
        }}</strong>
        <p>{{ t(plan.schedule_enabled ? "schedule_on" : "schedule_off") }}</p>
      </div>
      <div class="dashboard-card dashboard-preview">
        <h3>{{ t("preview") }}</h3>
        <template v-if="plan.preview.length">
          <strong
            >{{ selectedCount }} <span>{{ t("selected") }}</span></strong
          >
          <p>
            {{
              t("dashboard_skipped", {
                count: plan.preview.length - selectedCount,
              })
            }}
          </p>
        </template>
        <p v-else>{{ t("no_preview") }}</p>
        <p v-if="dirty" class="dashboard-note">{{ t("saved_preview") }}</p>
        <p class="dashboard-note">{{ t("dashboard_preview_note") }}</p>
        <button
          class="dashboard-link"
          type="button"
          @click="emit('openPreview')"
        >
          {{ t("open_preview") }}
        </button>
      </div>
    </div>
  </section>
</template>
