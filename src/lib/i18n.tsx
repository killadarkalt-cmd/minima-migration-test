import { DirectionProvider } from "@radix-ui/react-direction";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { ar, en, type DictKey } from "./dictionary";

export type Lang = "en" | "ar";
const LANG_KEY = "minima-lang";

interface I18nValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  locale: string;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: DictKey, vars?: Record<string, string | number>) => string;
  formatDate: (date: Date, options: Intl.DateTimeFormatOptions) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === "ar" || stored === "en") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(LANG_KEY, next);
  }, []);

  const value = useMemo<I18nValue>(() => {
    const dict = lang === "ar" ? ar : en;
    const locale = lang === "ar" ? "ar" : "en-GB";
    return {
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      locale,
      setLang,
      toggleLang: () => setLang(lang === "ar" ? "en" : "ar"),
      t: (key, vars) => {
        let text = dict[key] ?? en[key];
        if (vars)
          for (const [k, v] of Object.entries(vars)) text = text.replaceAll(`{${k}}`, String(v));
        return text;
      },
      formatDate: (date, options) => new Intl.DateTimeFormat(locale, options).format(date),
    };
  }, [lang, setLang]);

  return (
    <I18nContext.Provider value={value}>
      <DirectionProvider dir={value.dir}>{children}</DirectionProvider>
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside LanguageProvider");
  return ctx;
}
