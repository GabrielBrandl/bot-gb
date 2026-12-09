import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "gb-cookie-consent";

type Consent = "essential" | "all";

function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "essential" || v === "all") return v;
  } catch {
    /* ignore */
  }
  return null;
}

function writeConsent(value: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent("gb:cookie-consent", { detail: value }));
}

/** Carrega scripts de medição apenas com consentimento "all". */
export function applyTrackingConsent(consent: Consent | null) {
  if (consent !== "all") return;
  // Placeholder: conecte GA/Meta Pixel aqui somente após aceite.
  // Ex.: window.gtag?.("consent", "update", { analytics_storage: "granted" });
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    if (existing) {
      applyTrackingConsent(existing);
      return;
    }
    setVisible(true);
  }, []);

  if (!visible) return null;

  function accept(value: Consent) {
    writeConsent(value);
    applyTrackingConsent(value);
    setVisible(false);
  }

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
      className="fixed inset-x-0 bottom-0 z-[80] p-4 md:p-6"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-[var(--gb-border)] bg-[var(--gb-surface)] p-4 shadow-2xl md:flex-row md:items-center md:p-5">
        <div className="flex-1">
          <p id="cookie-title" className="text-sm font-semibold text-[var(--gb-text)]">
            Cookies e privacidade
          </p>
          <p id="cookie-desc" className="mt-1 text-xs leading-relaxed text-[var(--gb-muted)]">
            Usamos cookies essenciais para login e segurança. Medição opcional só com o seu aceite. Veja o{" "}
            <Link to="/legal/cookies" className="underline underline-offset-2">
              aviso de cookies
            </Link>{" "}
            e a{" "}
            <Link to="/legal/privacidade" className="underline underline-offset-2">
              política de privacidade
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-shrink-0 flex-wrap gap-2">
          <button
            type="button"
            className="rounded-xl border border-[var(--gb-border)] px-3 py-2 text-xs font-semibold text-[var(--gb-text)]"
            onClick={() => accept("essential")}
          >
            Só essenciais
          </button>
          <button
            type="button"
            className="gb-btn-primary rounded-xl px-3 py-2 text-xs"
            onClick={() => accept("all")}
          >
            Aceitar todos
          </button>
        </div>
      </div>
    </div>
  );
}
