import { createApp, h, ref } from "vue";
import LogHistory from "../../frontend/components/LogHistory.vue";
import { createPanelI18n } from "../../frontend/i18n";
import styles from "../../frontend/style.css?inline";
import type { HomeAssistant } from "../../frontend/types";

const host = document.querySelector("#app");
if (!host) throw new Error("Missing test fixture host");
const shadow = host.attachShadow({ mode: "open" });
const style = document.createElement("style");
style.textContent = styles;
const root = document.createElement("div");
shadow.append(style, root);

const requests: Record<string, unknown>[] = [];
const fail = ref(false);
const active = ref(false);
const hass: HomeAssistant = {
  states: {},
  config: { time_zone: "UTC" },
  language: "en",
  async callWS<T>(request: Record<string, unknown>): Promise<T> {
    requests.push(request);
    if (fail.value) throw new Error("logbook unavailable");
    return [
      {
        when: 1700000000,
        name: "C.A.S.P.E.R.",
        entity_id: "light.test",
        message: "ran the scheduled start action (light.turn_on)",
      },
      {
        when: 1699999999,
        name: "C.A.S.P.E.R.",
        entity_id: "light.old",
        message: "could not run the scheduled end action",
      },
      {
        when: 1700000001,
        name: "Other",
        entity_id: "light.other",
        message: "unrelated",
      },
    ] as T;
  },
};
Object.assign(window, { historyFixture: { requests, fail, active } });
createApp({
  render: () =>
    h(LogHistory, {
      hass,
      active: active.value,
      entityName: (id: string) => id,
      actionName: (action?: string) =>
        action === "light.turn_on" ? "turn on" : "",
      formatError: (error: unknown) =>
        error instanceof Error ? error.message : String(error),
    }),
})
  .use(createPanelI18n())
  .mount(root);
