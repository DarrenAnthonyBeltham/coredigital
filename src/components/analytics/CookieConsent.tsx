"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "../LocaleProvider";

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
      style={{
        position: "fixed",
        left: "1rem",
        right: "1rem",
        bottom: "1rem",
        maxWidth: "460px",
        zIndex: 90,
        padding: "1rem 1.15rem",
        borderRadius: "14px",
        background: "#070e26",
        color: "#f8fafc",
        border: "1px solid rgba(125, 211, 252, 0.28)",
        boxShadow: "0 20px 50px rgba(7, 14, 38, 0.45)",
      }}
    >
      <p style={{ fontSize: "0.84rem", lineHeight: 1.5, color: "#e2e8f0" }}>
        {isId ? (
          <>
            Kami menggunakan cookie analitik opsional untuk memahami halaman yang paling membantu. Lihat{" "}
            <Link href="/privacy" style={{ color: "#7dd3fc", textDecoration: "underline" }}>
              Kebijakan Privasi
            </Link>
            .
          </>
        ) : (
          <>
            We use optional analytics cookies to understand which pages help visitors most. See our{" "}
            <Link href="/privacy" style={{ color: "#7dd3fc", textDecoration: "underline" }}>
              Privacy Policy
            </Link>
            .
          </>
        )}
      </p>
      <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.85rem", flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="btn btn-primary"
          style={{ height: "36px", padding: "0 1rem", fontSize: "0.82rem" }}
        >
          {isId ? "Terima analitik" : "Accept analytics"}
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="btn btn-dark-ghost"
          style={{ height: "36px", padding: "0 1rem", fontSize: "0.82rem" }}
        >
          {isId ? "Esensial saja" : "Essential only"}
        </button>
      </div>
    </div>
  );
}
