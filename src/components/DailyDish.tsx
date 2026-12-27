import { useCallback, useEffect, useState } from "react";

// Deja visible el saludo de Navidad antes de mostrar el plato del día.
const SHOW_AFTER_MS = 7600;
const CLOSE_ANIMATION_MS = 220;

export function DailyDish() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const close = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
    }, CLOSE_ANIMATION_MS);
  }, [leaving]);

  // Show on every page entry; dismissal only lasts for the current visit.
  useEffect(() => {
    let timer = window.setTimeout(() => setOpen(true), SHOW_AFTER_MS);
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      window.clearTimeout(timer);
      setOpen(false);
      setLeaving(false);
      timer = window.setTimeout(() => setOpen(true), SHOW_AFTER_MS);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", onPageShow);
    };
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
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className={`daily-dish-overlay fixed inset-0 z-[90] flex items-end justify-center bg-ink/70 p-4 backdrop-blur-sm sm:items-center ${
        leaving ? "is-leaving" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-dish-title"
      onClick={close}
    >
      <div
        className={`daily-dish-card w-full max-w-md overflow-hidden rounded-3xl border border-gold/30 bg-cream-2 text-ink shadow-[0_24px_80px_rgba(0,0,0,0.55)] ${
          leaving ? "is-leaving" : ""
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative">
          <img
            src="/alitas-barbacoa.jpg"
            alt="Alitas barbacoa"
            className="h-72 w-full object-cover object-center sm:h-80"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-4 py-1.5 font-sans text-[16px] font-semibold uppercase tracking-[0.12em] text-ink shadow">
            Plato del día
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
          <h2 id="daily-dish-title" className="mt-1 font-display text-[1.9rem] leading-tight">
            Alitas Barbacoa
          </h2>
          <p className="mt-2 font-sans text-[14px] leading-relaxed text-ink/70">
            Plato del día de hoy: alitas barbacoa.
          </p>

          <button
            type="button"
            onClick={close}
            className="mt-5 w-full rounded-full px-6 py-2.5 font-sans text-[13px] text-ink/60 transition hover:text-ink"
          >
            Entendido
          </button>
          <p className="mt-1 font-sans text-[11px] text-ink/45">
            Se mostrará nuevamente cuando vuelvas a abrir el menú.
          </p>
        </div>
      </div>
    </div>
  );
}
