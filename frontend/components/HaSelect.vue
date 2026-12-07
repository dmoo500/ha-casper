<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { eventValue } from "../helpers/ha";
import type { HomeAssistant } from "../types";

const props = defineProps<{
  hass: HomeAssistant | null;
  label: string;
  options: { value: string; label: string }[];
  disabled?: boolean;
}>();
const value = defineModel<string>({ required: true });
const { t } = useI18n();
const error = ref(false);
const selector = computed(() => ({
  select: { mode: "dropdown", options: props.options },
}));
function changed(event: Event): void {
  const selected = eventValue(event);
  if (
    typeof selected !== "string" ||
    !props.options.some((option) => option.value === selected)
  ) {
    console.error(
      "CASPER received an invalid Home Assistant selection",
      selected,
    );
    error.value = true;
    return;
  }
  value.value = selected;
  error.value = false;
}
</script>

<template>
  <div class="ha-field">
    <ha-selector
      v-if="hass"
      :hass.prop="hass"
      :selector.prop="selector"
      :value.prop="value"
      :label.prop="label"
      :disabled.prop="disabled"
      :required.prop="true"
      @value-changed="changed"
    />
    <p v-if="error" class="notice error" role="alert">
      {{ t("selection_error") }}
    </p>
  </div>
</template>
