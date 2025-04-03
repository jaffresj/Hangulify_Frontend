import { createI18n } from "vue-i18n";
import messages from "./i18n/messages";

const supportedLanguages = Object.keys(messages);

function getDefaultLocale() {
  const storedLocale = localStorage.getItem("locale");
  if (storedLocale && supportedLanguages.includes(storedLocale)) {
    return storedLocale;
  }
  const browserLocale = navigator.language.split("-")[0];
  if (supportedLanguages.includes(browserLocale)) {
    return browserLocale;
  }
  return "en";
}

const i18n = createI18n({
  legacy: false,
  locale: getDefaultLocale(),
  fallbackLocale: "en",
  messages,
});

export default i18n;
