import { onMounted, onUnmounted, ref, watch } from "vue";
import type { PanelState, Plan } from "../types";

/** Plan state and WebSocket communication shared by the panel sections. */
export function usePlan(
  state: PanelState,
  t: (key: string) => string,
  refreshPaused: () => boolean,
) {
  const plan = ref<Plan | null>(null);
  const busy = ref(false);
  const error = ref("");
  const dirty = ref(false);
  let refreshTimer: ReturnType<typeof setInterval> | undefined;

  async function request<T>(
    type: string,
    extra: Record<string, unknown> = {},
  ): Promise<T> {
    if (!state.hass) throw new Error(t("not_connected"));
    return state.hass.callWS<T>({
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
  watch(
    () => state.hass,
    (hass) => {
      if (hass && !plan.value && !busy.value && !error.value) void load();
    },
    { immediate: true },
  );
  onMounted(() => {
    refreshTimer = setInterval(() => {
      if (state.hass && !dirty.value && !busy.value && !refreshPaused())
        void load();
    }, 60000);
  });
  onUnmounted(() => clearInterval(refreshTimer));

  return {
    plan,
    busy,
    error,
    dirty,
    request,
    message,
    load,
    save,
    toggle,
    toggleSchedule,
  };
}
