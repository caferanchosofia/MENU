import { useCallback, useEffect, useState } from "react";

const SHOW_AFTER_MS = 900;
const CLOSE_ANIMATION_MS = 220;

export function ATVPromo() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
    }, CLOSE_ANIMATION_MS);
  }, [leaving]);

  if (!open) return null;

  return (
    <div
      className={`atv-promo-overlay fixed inset-0 z-[90] flex items-end justify-center bg-ink/70 p-4 backdrop-blur-sm sm:items-center ${
        leaving ? "is-leaving" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="atv-promo-title"
      onClick={close}
    >
      <div
        className={`atv-promo-card w-full max-w-sm overflow-hidden rounded-3xl border border-gold/30 bg-cream-2 text-ink shadow-[0_24px_80px_rgba(0,0,0,0.55)] ${
          leaving ? "is-leaving" : ""
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative">
          <img
            src="/images/paseo-cuatrimotos-visitantes.jpg"
            alt="Grupo de visitantes junto a cuatrimotos en Rancho Sofía"
            className="h-56 w-full object-cover object-center sm:h-64"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ink shadow">
            Actividades
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar promoción de cuatrimotos"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 font-sans text-xl leading-none text-cream backdrop-blur transition hover:bg-ink/85"
          >
            ×
          </button>
        </div>

        <div className="px-6 pb-6 pt-5 text-center">
          <p className="font-script text-[1.6rem] leading-none text-wood-deep">Rancho Sofía</p>
          <h2 id="atv-promo-title" className="mt-1 font-display text-[1.9rem] leading-tight">
            Paseos en cuatrimoto
          </h2>
          <p className="mt-2 font-sans text-[14px] leading-relaxed text-ink/70">
            Suma aventura a tu visita. Consulta horarios, tarifas y disponibilidad.
          </p>
          <p className="mt-2 font-sans text-[11px] text-ink/45">Foto de visitantes · Flores, Comayagua.</p>

          <p className="mt-5 rounded-2xl border border-gold/30 bg-ink px-4 py-3 font-sans text-[12px] font-semibold leading-relaxed text-gold-light">
            Consulta en el área de cuatrimotos o en el café.
          </p>
          <button
            type="button"
            onClick={close}
            className="mt-2 w-full rounded-full px-6 py-2.5 font-sans text-[13px] text-ink/60 transition hover:text-ink"
          >
            Entendido
          </button>
          <p className="mt-1 font-sans text-[11px] text-ink/45">
            La actividad aparecerá nuevamente cuando vuelvas a abrir el menú.
          </p>
        </div>
      </div>
    </div>
  );
}
