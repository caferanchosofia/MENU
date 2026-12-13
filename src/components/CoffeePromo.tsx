import { useCallback, useEffect, useState } from "react";
import { useStore } from "../store";
import { scrollToPrices } from "../utils/navigation";

const STORAGE_KEY = "rs-coffee-promo-dismissed-at";
const HIDE_FOR_MS = 3 * 60 * 60 * 1000; // 3 horas
const SHOW_AFTER_MS = 1400;

function wasRecentlyDismissed(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const dismissedAt = Number(raw);
    if (!Number.isFinite(dismissedAt)) return false;
    return Date.now() - dismissedAt < HIDE_FOR_MS;
  } catch {
    return false;
  }
}

function rememberDismissed() {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Sin almacenamiento: simplemente se cierra el aviso.
  }
}

export function CoffeePromo() {
  const { setVenue } = useStore();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (wasRecentlyDismissed()) return;
    const timer = window.setTimeout(() => setOpen(true), SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open ]);

  const close = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      rememberDismissed();
      setOpen(false);
      setLeaving(false);
    }, 220);
  }, [leaving]);

  const goToCafe = useCallback(() => {
    setVenue("cafe");
    close();
    scrollToPrices();
  }, [close, setVenue]);

  if (!open) return null;

  return (
    <div
      className={`coffee-promo-overlay fixed inset-0 z-[90] flex items-end justify-center bg-ink/70 p-4 backdrop-blur-sm sm:items-center ${
        leaving ? "is-leaving" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="coffee-promo-title"
      onClick={close}
    >
      <div
        className={`coffee-promo-card w-full max-w-sm overflow-hidden rounded-3xl border border-gold/30 bg-cream-2 text-ink shadow-[0_24px_80px_rgba(0,0,0,0.55)] ${
          leaving ? "is-leaving" : ""
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative">
          <img
            src="/images/cafe-promo.jpg"
            alt="Capuchino con arte latte en la cafetería"
            className="h-56 w-full object-cover sm:h-64"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ink shadow">
            Promoción
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar promoción"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 font-sans text-xl leading-none text-cream backdrop-blur transition hover:bg-ink/85"
          >
            ×
          </button>
        </div>

        <div className="px-6 pb-6 pt-5 text-center">
          <p className="font-script text-[1.6rem] leading-none text-wood-deep">Rancho Sofía</p>
          <h2 id="coffee-promo-title" className="mt-1 font-display text-[1.9rem] leading-tight">
            ¡Llegó la hora del café!
          </h2>
          <p className="mt-2 font-sans text-[14px] leading-relaxed text-ink/70">
            Visita nuestra cafetería: capuchinos, lattes, mocas y bebidas frías recién hechas.
          </p>

          <button
            type="button"
            onClick={goToCafe}
            className="mt-5 w-full rounded-full bg-ink px-6 py-3 font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-coal"
          >
            Ver carta de café
          </button>
          <button
            type="button"
            onClick={close}
            className="mt-2 w-full rounded-full px-6 py-2.5 font-sans text-[13px] text-ink/60 transition hover:text-ink"
          >
            Ahora no
          </button>
          <p className="mt-1 font-sans text-[11px] text-ink/45">
            Al cerrar, no volverá a aparecer en 3 horas.
          </p>
        </div>
      </div>
    </div>
  );
}
