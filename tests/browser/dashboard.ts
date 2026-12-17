import { createApp, h, reactive, ref } from "vue";
import DashboardSummary from "../../frontend/components/DashboardSummary.vue";
import PreviewList from "../../frontend/components/PreviewList.vue";
import { createPanelI18n } from "../../frontend/i18n";
import styles from "../../frontend/style.css?inline";
import type { HomeAssistant, Plan, Preview } from "../../frontend/types";

const host = document.querySelector("#app");
if (!host) throw new Error("Missing test fixture host");
const shadow = host.attachShadow({ mode: "open" });
const style = document.createElement("style");
style.textContent = styles;
const root = document.createElement("div");
shadow.append(style, root);

const preview: Preview = {
  entry_id: "example",
  profile_id: "default",
  entity_id: "light.example",
  source_date: "2026-01-01",
  start: "2026-01-01T10:00:00Z",
  end: "2026-01-01T11:00:00Z",
  selected: true,
  skip_reasons: [],
};
const plan = reactive<Plan>({
  enabled: true,
  schedule_enabled: true,
  entries: [],
  windows: [],
  profiles: [],
  revision: 1,
  last_error: null,
  preview: [
    preview,
    {
      ...preview,
      entry_id: "random",
      selected: false,
      skip_reasons: ["random"],
    },
  ],
});
const dirty = ref(false);
const previewFail = ref(false);
const requests: Record<string, unknown>[] = [];
const hass: HomeAssistant = {
  states: {},
  config: { time_zone: "UTC" },
  language: "en",
  async callWS<T>(request: Record<string, unknown>): Promise<T> {
    requests.push(request);
    if (previewFail.value) throw new Error("preview unavailable");
    return {
      ...plan,
      preview: [{ ...preview, entity_id: "light.month" }],
    } as T;
  },
};
const i18n = createPanelI18n();
Object.assign(window, {
  dashboardFixture: { plan, dirty, i18n, previewFail, requests },
});
createApp({
  render: () =>
    location.search
      ? h(PreviewList, {
          plan,
          dirty: dirty.value,
          active: true,
          hass,
          entityName: (id: string) => id,
          formatError: (error: unknown) =>
            error instanceof Error ? error.message : String(error),
        })
      : h(DashboardSummary, { plan, dirty: dirty.value }),
})
  .use(i18n)
  .mount(root);
