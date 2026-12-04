import { createI18n } from "vue-i18n";
import de from "../custom_components/casper_presence/translations/de.json";
import en from "../custom_components/casper_presence/translations/en.json";

export function createPanelI18n() {
  return createI18n({
    legacy: false,
    locale: "en",
    fallbackLocale: "en",
    messages: { de: de.config_panel, en: en.config_panel },
  });
}

export function panelLocale(language: string): "de" | "en" {
  return language.toLowerCase().split(/[-_]/)[0] === "de" ? "de" : "en";
}
