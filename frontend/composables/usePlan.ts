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
  const cancelActiveProfileEntities = ref<
    { profile_id: string; entity_id: string }[]
  >([]);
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
  async function load(): Promise<boolean> {
    if (busy.value) return false;
    busy.value = true;
    try {
      plan.value = await request<Plan>("get");
      error.value = "";
      return true;
    } catch (err) {
      error.value = message(err);
      return false;
    } finally {
      busy.value = false;
    }
  }
  async function toggleSchedule(): Promise<void> {
    if (!plan.value || busy.value) return;
    busy.value = true;
    try {
      const enabled = !plan.value.schedule_enabled;
      const status = await request<{ enabled: boolean }>(
        "set_schedule_enabled",
        { enabled },
      );
      plan.value.schedule_enabled = enabled;
      plan.value.enabled = status.enabled;
      const saved = await request<Plan>("get");
      plan.value.preview = saved.preview;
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
        profiles: plan.value.profiles,
        cancel_active_profile_entities: cancelActiveProfileEntities.value,
      });
      dirty.value = false;
      cancelActiveProfileEntities.value = [];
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
      if (!state.hass || busy.value) return;
      if (!dirty.value && !refreshPaused()) {
        void load();
      } else {
        void request<Plan>("get")
          .then((status) => {
            if (plan.value) {
              plan.value.enabled = status.enabled;
              plan.value.schedule_enabled = status.schedule_enabled;
              plan.value.last_action = status.last_action;
              plan.value.last_error = status.last_error;
              plan.value.preview = status.preview;
            }
          })
          .catch((err: unknown) => {
            error.value = message(err);
          });
      }
    }, 60000);
  });
  onUnmounted(() => clearInterval(refreshTimer));

  return {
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
  };
}
