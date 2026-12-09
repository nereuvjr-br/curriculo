"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

const CONSENT_KEY = "nereujr-analytics-consent";
const CONSENT_EVENT = "nereujr-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(CONSENT_KEY);
}

export function AnalyticsConsent() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, () => "loading");

  function choose(value: "accepted" | "declined") {
    window.localStorage.setItem(CONSENT_KEY, value);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  }

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script src="https://www.googletagmanager.com/gtag/js?id=G-0SCY54SM2S" strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-0SCY54SM2S',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {consent === null && (
        <aside className="no-print fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-4 shadow-lg" aria-label="Preferências de privacidade">
          <p className="text-sm text-slate-600">
            Este site usa Google Analytics para entender visitas e melhorar a experiência. Você pode aceitar ou continuar sem métricas.
          </p>
          <div className="mt-3 flex gap-3">
            <button type="button" onClick={() => choose("accepted")} className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Aceitar</button>
            <button type="button" onClick={() => choose("declined")} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-300">Recusar</button>
          </div>
        </aside>
      )}
    </>
  );
}
