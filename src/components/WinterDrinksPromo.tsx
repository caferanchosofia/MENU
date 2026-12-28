import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { useStore } from "../store";
import { scrollToPrices } from "../utils/navigation";
import { ArrowRightIcon } from "./Icons";
import { SantaClaus } from "./SantaClaus";

// Deja visible el saludo de Navidad antes de mostrar la promoción de invierno.
const SHOW_AFTER_MS = 7600;
const CLOSE_ANIMATION_MS = 220;

const DRINKS = [
  {
    name: "Café americano",
    description: "Intenso y aromático.",
    image: "/americano.jpeg",
    alt: "Café americano Rancho Sofía",
    fit: "object-cover",
  },
  {
    name: "Chocolate caliente",
    description: "Cremoso con marshmallows.",
    image: "/chocolate-caliente.jpeg",
    alt: "Chocolate caliente con marshmallows",
    fit: "object-contain",
  },
] as const;

export function WinterDrinksPromo() {
  const { setVenue } = useStore();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const snow = useMemo(
    () =>
      Array.from({ length: 26 }, (_, index) => ({
        id: index,
        left: (index * 37 + 11) % 100,
        size: 3 + (index % 4),
        fall: 12 + (index % 6) * 2.5,
        delay: -(index % 9) * 1.7,
        sway: 5 + (index % 5) * 3,
        swayDuration: 4 + (index % 4),
        flake: index % 3 === 0,
      })),
    [],
  );

  const close = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
    }, CLOSE_ANIMATION_MS);
  }, [leaving]);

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

  const goToDrinks = () => {
    setVenue("cafe");
    close();
    window.setTimeout(scrollToPrices, 260);
  };

  if (!open) return null;

  return (
    <div
      className={`winter-promo-overlay fixed inset-0 z-[90] flex items-end justify-center overflow-y-auto bg-[#07111d]/80 p-4 backdrop-blur-sm sm:items-center ${
        leaving ? "is-leaving" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="winter-drinks-title"
      onClick={close}
    >
      <div className="winter-promo-snow pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="winter-promo-frost absolute inset-0" />
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(174,216,235,0.18),transparent_68%)]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.12),transparent_68%)]" />
        {snow.map((flake) => (
          <span
            key={flake.id}
            className="winter-promo-flake"
            style={
              {
                left: `${flake.left}%`,
                "--fall": `${flake.fall}s`,
                "--delay": `${flake.delay}s`,
                "--sway": `${flake.sway}px`,
                "--sway-duration": `${flake.swayDuration}s`,
              } as CSSProperties
            }
          >
            <span
              className="block"
              style={{
                fontSize: flake.flake ? flake.size + 7 : flake.size + 2,
                lineHeight: 1,
                color: flake.flake ? "#e7f4f8" : "#d5e9f0",
                opacity: 0.25 + (flake.id % 5) * 0.1,
              }}
            >
              {flake.flake ? "❄" : "•"}
            </span>
          </span>
        ))}
      </div>

      <div
        className={`winter-promo-card relative max-h-[calc(100svh-2rem)] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-gold/30 bg-cream-2 text-ink shadow-[0_24px_80px_rgba(0,0,0,0.55)] ${
          leaving ? "is-leaving" : ""
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar promoción"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ink/10 font-sans text-xl leading-none text-ink backdrop-blur transition hover:bg-ink/20"
        >
          ×
        </button>

        <div className="p-5 sm:p-8">
          <div className="pr-10">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
              Café Rancho Sofía · Temporada de invierno
            </p>
            <div className="mt-2 flex items-center gap-3">
              <SantaClaus className="h-12 w-12 shrink-0 sm:h-16 sm:w-16" />
              <h2 id="winter-drinks-title" className="font-display text-[2.2rem] leading-none sm:text-[3rem]">
                Disfruta el <span className="italic text-gold-deep">frío</span>
              </h2>
            </div>
            <p className="mt-3 max-w-xl font-sans text-[14px] font-light leading-relaxed text-ink/60">
              Café, chocolate caliente y bebidas del día para acompañarte en las tardes más frías.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            {DRINKS.map((drink, index) => (
              <figure
                key={drink.name}
                className="winter-drink-card group overflow-hidden rounded-[22px] border border-gold/25 bg-cream shadow-[0_12px_30px_-20px_rgba(18,16,14,0.45)] transition duration-300 hover:border-gold/60 hover:shadow-[0_18px_36px_-20px_rgba(18,16,14,0.5)]"
                style={{ "--drink-delay": `${index * 100}ms` } as CSSProperties}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#12100e]">
                  <img
                    src={drink.image}
                    alt={drink.alt}
                    className={`h-full w-full ${drink.fit} transition-transform duration-700 ease-out group-hover:scale-105`}
                    loading="eager"
                    decoding="async"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 font-sans text-[8px] font-semibold uppercase tracking-[0.14em] text-ink shadow-sm">
                    Del día
                  </span>
                </div>
                <figcaption className="px-3 py-3 sm:px-4 sm:py-4">
                  <p className="font-sans text-[8px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    Café Rancho Sofía
                  </p>
                  <h3 className="mt-1 font-display text-[1.25rem] leading-none text-ink sm:text-[1.5rem]">
                    {drink.name}
                  </h3>
                  <p className="mt-2 font-sans text-[11px] font-light leading-relaxed text-ink/55">
                    {drink.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="winter-drinks-feature mt-5 flex items-center gap-3 rounded-[22px] border border-gold/25 bg-gold/10 p-4">
            <span className="winter-promo-snowflake grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 font-sans text-xl text-gold-deep" aria-hidden="true">
              ❄
            </span>
            <div>
              <h3 className="font-display text-[1.45rem] leading-none text-ink">Bebidas del día</h3>
              <p className="mt-1.5 font-sans text-[12px] font-light leading-relaxed text-ink/55">
                Elige tu favorito y disfrútalo caliente.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={goToDrinks}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-gold-light"
            >
              Ver bebidas del día
              <ArrowRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={close}
              className="rounded-full border border-ink/15 px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60 transition hover:border-gold/60 hover:text-ink"
            >
              Entendido
            </button>
          </div>
          <p className="mt-3 text-center font-sans text-[10px] text-ink/40">
            Se mostrará nuevamente cuando vuelvas a abrir el menú.
          </p>
        </div>
      </div>
    </div>
  );
}
