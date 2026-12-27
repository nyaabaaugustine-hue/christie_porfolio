import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import de from "./locales/de.json";
import ar from "./locales/ar.json";

export const SUPPORTED_LANGUAGE_CODES = ["en", "fr", "es", "de", "ar"];
export const LANGUAGE_STORAGE_KEY = "language";

function readStoredLanguage(): string {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored && SUPPORTED_LANGUAGE_CODES.includes(stored)) return stored;
  } catch {
    // Storage can be blocked by browser settings.
  }
  return "en";
}

// Keep the page language and reading direction in step with the chosen language.
export function applyDocumentLanguage(lng: string) {
  if (typeof document === "undefined") return;
  const code = lng.slice(0, 2);
  document.documentElement.lang = code;
  document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
}

const initialLanguage = readStoredLanguage();
applyDocumentLanguage(initialLanguage);

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
    fr: { translation: fr },
    de: { translation: de },
    ar: { translation: ar },
  },
  lng: initialLanguage,
  fallbackLng: "en",
  supportedLngs: SUPPORTED_LANGUAGE_CODES,
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (lng) => {
  const code = lng.slice(0, 2);
  applyDocumentLanguage(code);
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // Storage can be blocked by browser settings.
  }
});

export default i18n;
