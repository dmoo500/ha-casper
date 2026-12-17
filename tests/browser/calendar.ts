import { createApp, h, nextTick, ref } from "vue";
import DeviceCalendar from "../../frontend/components/DeviceCalendar.vue";
import { createPanelI18n } from "../../frontend/i18n";
import styles from "../../frontend/style.css?inline";
import type { Entry } from "../../frontend/types";

document.body.style.minHeight = "1800px";
document.body.style.setProperty("--primary-color", "#03a9f4");
document.body.style.setProperty("--divider-color", "#888");
const host = document.querySelector("#app");
if (!host) throw new Error("Missing test fixture host");
const shadow = host.attachShadow({ mode: "open" });
const style = document.createElement("style");
style.textContent = `${styles} ha-button { display: inline-block; padding: 8px; }`;
const root = document.createElement("div");
shadow.append(style, root);

const entry = ref<Entry>({
  id: "example",
  entity_id: "light.example",
  day: 0,
  start: 600,
  duration: 120,
  jitter: 0,
  probability: 100,
  enabled: true,
  mode: "power",
  end_action: "off",
  script: "",
  media_id: "",
  media_type: "",
});
const result = { edits: 0, updates: [] as Entry[] };
Object.assign(window, { calendarFixture: { entry, result } });
createApp({
  render: () =>
    h(DeviceCalendar, {
      entries: [entry.value],
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      onEdit: () => result.edits++,
      onUpdate: (value: Entry) => {
        result.updates.push(value);
        entry.value = value;
      },
    }),
})
  .use(createPanelI18n())
  .mount(root);
void nextTick(() => {
  const calendar = shadow.querySelector(".calendar-scroll");
  if (!calendar) throw new Error("Missing test calendar");
  calendar.scrollTop = 300;
});
