"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "../LocaleProvider";
import styles from "./CookieConsent.module.css";

const CONSENT_KEY = "cd_cookie_consent";

export type ConsentChoice = "granted" | "denied";

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  const val = window.localStorage.getItem(CONSENT_KEY);
  return val === "granted" || val === "denied" ? val : null;
}

export default function CookieConsent() {
  const { isId } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (readConsent() === null) setVisible(true);
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--cookie-offset", visible ? "140px" : "0px");
    return () => {
      document.documentElement.style.setProperty("--cookie-offset", "0px");
    };
  }, [visible]);

  const choose = (choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          analytics_storage: choice,
          ad_storage: choice,
          ad_user_data: choice,
          ad_personalization: choice,
        });
      }
      window.dispatchEvent(new CustomEvent("cd-consent-change", { detail: choice }));
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className={styles.banner}
    >
      <p className={styles.text}>
        {isId ? (
          <>
            Kami menggunakan cookie analitik opsional untuk memahami halaman yang paling membantu. Lihat{" "}
            <Link href="/privacy" className={styles.link}>
              Kebijakan Privasi
            </Link>
            .
          </>
        ) : (
          <>
            We use optional analytics cookies to understand which pages help visitors most. See our{" "}
            <Link href="/privacy" className={styles.link}>
              Privacy Policy
            </Link>
            .
          </>
        )}
      </p>
      <div className={styles.actions}>
        <button
          type="button"
          onClick={() => choose("granted")}
          className={`btn btn-inverted ${styles.btnSm}`}
        >
          {isId ? "Terima analitik" : "Accept analytics"}
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className={`btn btn-dark-ghost ${styles.btnSm}`}
        >
          {isId ? "Esensial saja" : "Essential only"}
        </button>
      </div>
    </div>
  );
}
