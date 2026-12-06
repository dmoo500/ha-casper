import { LitElement, html, unsafeCSS } from "lit";
import { createApp, shallowReactive, type App as VueApp } from "vue";
import CasperApp from "./components/CasperApp.vue";
import { createPanelI18n, panelLocale } from "./i18n";
import styles from "./style.css?inline";
import type { HomeAssistant, PanelState } from "./types";

const iconFile = "icon.png";
const iconUrl = new URL(iconFile, import.meta.url).href;

class CasperPanel extends LitElement {
  static properties = { hass: { attribute: false }, narrow: { type: Boolean } };
  static styles = unsafeCSS(styles);

  declare hass: HomeAssistant | undefined;
  declare narrow: boolean;
  private readonly state = shallowReactive<PanelState>({
    hass: null,
    narrow: false,
  });
  private app: VueApp | null = null;
  private readonly i18n = createPanelI18n();

  connectedCallback(): void {
    super.connectedCallback();
    void this.updateComplete.then(() => {
      if (this.isConnected && !this.app) {
        const container = this.renderRoot.querySelector("#app");
        if (!container) throw new Error("CASPER panel container is missing");
        this.app = createApp(CasperApp, { state: this.state, iconUrl });
        this.app.use(this.i18n);
        this.app.mount(container);
      }
    });
  }

  disconnectedCallback(): void {
    this.app?.unmount();
    this.app = null;
    super.disconnectedCallback();
  }

  protected willUpdate(): void {
    this.state.hass = this.hass ?? null;
    this.state.narrow = Boolean(this.narrow);
    this.i18n.global.locale.value = panelLocale(this.hass?.language ?? "en");
  }

  protected render() {
    return html`<div id="app"></div>`;
  }
}

customElements.define("casper-panel", CasperPanel);
