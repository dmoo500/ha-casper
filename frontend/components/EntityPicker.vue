<script setup lang="ts">
import { loadHaComponents } from "@kipk/load-ha-components";
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { selectedEntity } from "../helpers/ha";
import type { HomeAssistant } from "../types";

const props = defineProps<{
  hass: HomeAssistant | null;
  label: string;
  domains: string[];
  exclude?: string[];
  disabled?: boolean;
}>();
const value = defineModel<string>({ required: true });
const { t } = useI18n();
const ready = ref(false);
const error = ref("");
const selector = computed(() => ({
  entity: {
    filter: [{ domain: props.domains }],
    exclude_entities: props.exclude ?? [],
  },
}));

async function load(): Promise<void> {
  error.value = "";
  try {
    await loadHaComponents(["ha-selector"]);
    ready.value = true;
  } catch (err) {
    console.error(
      "CASPER could not load the Home Assistant entity selector",
      err,
    );
    error.value = t("entity_picker_error");
  }
}

function changed(event: Event): void {
  try {
    value.value = selectedEntity(event);
    error.value = "";
  } catch (err) {
    console.error("CASPER received an invalid entity selection", err);
    error.value = t("entity_picker_error");
  }
}

onMounted(load);
</script>

<template>
  <div class="entity-picker">
    <ha-selector
      v-if="ready && hass"
      :hass.prop="hass"
      :selector.prop="selector"
      :value.prop="value || undefined"
      :label.prop="label"
      :required.prop="false"
      :disabled.prop="disabled ?? false"
      @value-changed="changed"
    />
    <template v-if="error">
      <p class="notice error" role="alert">{{ error }}</p>
      <ha-button @click="load">{{ t("retry") }}</ha-button>
    </template>
    <p v-if="!ready && !error" class="muted">
      {{ t("entity_picker_loading") }}
    </p>
  </div>
</template>
