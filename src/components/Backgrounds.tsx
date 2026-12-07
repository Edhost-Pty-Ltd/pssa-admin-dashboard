import { useState } from "react";

// Background options for the admin. While running `npm run dev` a small picker in the
// bottom-right corner lets you switch between them. The built dist always uses the DEFAULT_* values.

type Kind = "dashboard" | "login";

interface BackgroundOption {
  id: string;
  label: string;
  layers: React.ReactNode;
}

const grain = <div className="grain absolute inset-0 opacity-[0.035]" />;

const DASHBOARD_BACKGROUNDS: BackgroundOption[] = [
  {
    id: "city-strong",
    label: "City photo",
    layers: (
      <>
        <img src="/images/hero-city.webp" alt="" className="h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-soft/55 via-white/45 to-sand-light/65" />
        {grain}
      </>
    ),
  },
];

const loginGlows = (
  <>
    <div
      className="absolute -top-32 right-[-10%] h-[460px] w-[460px] rounded-full opacity-35"
      style={{ background: "radial-gradient(circle, #18a269 0%, transparent 70%)" }}
    />
    <div
      className="absolute -bottom-32 left-[-8%] h-[420px] w-[420px] rounded-full opacity-20"
      style={{ background: "radial-gradient(circle, #efe6d4 0%, transparent 70%)" }}
    />
    {grain}
  </>
);

const LOGIN_BACKGROUNDS: BackgroundOption[] = [
  {
    id: "hero-city",
    label: "A. Landing hero (city)",
    layers: (
      <>
        <img src="/images/hero-city.webp" alt="" className="h-full w-full scale-105 object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/40 to-navy" />
        {loginGlows}
      </>
    ),
  },
];

// The ones used in the built dist.
const DEFAULT_DASHBOARD = "city-strong";
const DEFAULT_LOGIN = "hero-city";

const OPTIONS: Record<Kind, BackgroundOption[]> = { dashboard: DASHBOARD_BACKGROUNDS, login: LOGIN_BACKGROUNDS };
const DEFAULTS: Record<Kind, string> = { dashboard: DEFAULT_DASHBOARD, login: DEFAULT_LOGIN };
const storageKey = (kind: Kind) => `pssa_bg_${kind}`;

function readChoice(kind: Kind) {
  if (!import.meta.env.DEV) return DEFAULTS[kind];
  try {
    return localStorage.getItem(storageKey(kind)) ?? DEFAULTS[kind];
  } catch {
    return DEFAULTS[kind];
  }
}

export function Background({ kind, className = "" }: { kind: Kind; className?: string }) {
  const [choice, setChoice] = useState(() => readChoice(kind));
  const options = OPTIONS[kind];
  const current = options.find((o) => o.id === choice) ?? options[0];

  const pick = (id: string) => {
    setChoice(id);
    try {
      localStorage.setItem(storageKey(kind), id);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
        {current.layers}
      </div>

      {/* Dev-only picker: not shown in the built dist */}
      {import.meta.env.DEV && options.length > 1 && (
        <div className="fixed right-4 bottom-4 z-[60] w-64 rounded-2xl border border-line bg-white p-3 text-xs text-ink shadow-[0_20px_50px_-15px_rgba(11,32,55,0.45)]">
          <p className="mb-2 font-bold uppercase tracking-[0.14em] text-navy/70">
            {kind === "login" ? "Sign-in background" : "Dashboard background"}
          </p>
          <div className="space-y-1">
            {options.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => pick(o.id)}
                className={`block w-full rounded-lg px-2.5 py-1.5 text-left font-semibold transition ${
                  o.id === current.id ? "bg-navy text-white" : "hover:bg-soft"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[10.5px] text-muted">Dev only. Tell Claude which letter you want.</p>
        </div>
      )}
    </>
  );
}
