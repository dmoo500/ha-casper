<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { groupEntries } from "./groups";
import { formatTime } from "./time";
import type { Entry } from "./types";

const props = defineProps<{
  entries: Entry[];
  days: string[];
  name: (id: string) => string;
}>();
const emit = defineEmits<{ edit: [entry: Entry] }>();
const { t } = useI18n();

const groups = computed(() => groupEntries(props.entries, props.name));
</script>

<template>
  <section>
    <h2>{{ t("overview_title") }}</h2>
    <p class="muted">{{ t("overview_help") }}</p>
    <p v-if="!groups.length" class="muted">{{ t("overview_empty") }}</p>
    <div v-for="group in groups" :key="group.id" class="overview-group">
      <h3>{{ group.name }}</h3>
      <p class="muted entity-id">{{ group.id }}</p>
      <ul class="overview-list">
        <li v-for="entry in group.entries" :key="entry.id">
          <div class="overview-entry">
            <strong
              >{{ days[entry.day] }} · {{ formatTime(entry.start) }}</strong
            >
            <span class="muted">
              {{ t("overview_duration", { minutes: entry.duration }) }} ·
              {{
                t("overview_probability", { probability: entry.probability })
              }}
              <template v-if="!entry.enabled"> · {{ t("inactive") }}</template>
            </span>
          </div>
          <button
            :aria-label="
              t('overview_edit', {
                name: group.name,
                day: days[entry.day],
                time: formatTime(entry.start),
              })
            "
            @click="emit('edit', entry)"
          >
            {{ t("edit") }}
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>
