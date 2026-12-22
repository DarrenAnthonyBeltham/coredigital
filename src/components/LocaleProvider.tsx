"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Locale } from "@/data/i18n";

const LOCALE_COOKIE = "cd_locale";
const LISTENERS = new Set<() => void>();

interface LocaleContextValue {
  locale: Locale;
  isId: boolean;
  setLocale: (next: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  isId: false,
  setLocale: () => {},
});

function readClientLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const paramLang = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
  if (paramLang === "id" || paramLang === "en") return paramLang;
  const match = document.cookie.match(/(?:^|;\s*)cd_locale=(id|en)(?:;|$)/);
  return match ? (match[1] as Locale) : "en";
}

function writeCookieLocale(locale: Locale) {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
}

function subscribe(cb: () => void) {
  LISTENERS.add(cb);
  return () => {
    LISTENERS.delete(cb);
  };
}

function notify() {
  LISTENERS.forEach((cb) => cb());
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore<Locale>(subscribe, readClientLocale, () => "en");

  const setLocale = useCallback((next: Locale) => {
    writeCookieLocale(next);
    if (typeof window !== "undefined") {
      document.documentElement.lang = next;
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      }
    }
    notify();
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    const paramLang = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
    if (paramLang === "id" || paramLang === "en") {
      writeCookieLocale(paramLang);
    }
  }, [locale]);

  return (
    <LocaleContext.Provider
      value={{ locale, isId: locale === "id", setLocale }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
