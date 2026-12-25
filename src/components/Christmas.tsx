import { useEffect, useMemo, useState, type CSSProperties } from "react";

/**
 * Decoración navideña elegante y discreta: nieve fina y lenta, guirnalda de
 * luces cálidas tipo incandescente y un mensaje "Feliz Navidad" que aparece al
 * entrar a la página y luego se desvanece.
 *
 * Para mostrarla solo en temporada, cambia ENABLED por `isHolidaySeason()`.
 */
const ENABLED = true;

const SNOW_COUNT = 32;
const LIGHT_COUNT = 24;
const GREETING_VISIBLE_MS = 6500;
const GREETING_FADE_MS = 800;

// Paleta cálida tipo incandescente (sin rojo/verde infantil).
const BULB_COLORS = [
  "#f4eee2", // blanco cálido
  "#c9a96e", // oro
  "#e4c04a", // ámbar
  "#e6d6b4", // oro suave
];

function isHolidaySeason(): boolean {
  const now = new Date();
  const m = now.getMonth(); // 0 = enero
  const d = now.getDate();
  if (m === 11) return true; // diciembre completo
  if (m === 0 && d <= 7) return true; // primeros días de enero
  return false;
}

function GreetingMessage() {
  const [shown, setShown] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    const hide = window.setTimeout(() => setShown(false), GREETING_VISIBLE_MS);
    const remove = window.setTimeout(
      () => setGone(true),
      GREETING_VISIBLE_MS + GREETING_FADE_MS,
    );
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`pointer-events-none fixed left-1/2 top-[60px] z-[53] -translate-x-1/2 select-none transition-all duration-700 ease-out ${
        shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
      aria-hidden="true"
    >
      <div className="rounded-full border border-gold/30 bg-ink/70 px-6 py-2.5 text-center shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-sm">
        <p
          className="font-script text-[2.1rem] leading-none text-gold-light"
          style={{ textShadow: "0 1px 14px rgba(201,169,110,0.5)" }}
        >
          Feliz Navidad
        </p>
        <p className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-cream/70">
          Rancho Sofía te desea felices fiestas
        </p>
      </div>
    </div>
  );
}

export function Christmas() {
  const active = ENABLED || isHolidaySeason();

  const snow = useMemo(
    () =>
      Array.from({ length: SNOW_COUNT }, (_, i) => {
        const size = 2 + Math.random() * 3.5; // 2–5.5px, fino
        const isFlake = Math.random() > 0.5;
        const light = Math.random() > 0.5;
        return {
          id: i,
          left: Math.random() * 100,
          size,
          fall: 16 + Math.random() * 12, // 16–28s, lento
          delay: -Math.random() * 26,
          sway: 6 + Math.random() * 14,
          swayDur: 5 + Math.random() * 5,
          opacity: 0.22 + Math.random() * 0.4, // sutil
          flake: isFlake,
          color: light ? "#f4eee2" : "#e6d6b4",
        };
      }),
    [],
  );

  const lights = useMemo(
    () =>
      Array.from({ length: LIGHT_COUNT }, (_, i) => {
        const color = BULB_COLORS[i % BULB_COLORS.length];
        return {
          id: i,
          left: ((i + 0.5) * 100) / LIGHT_COUNT,
          color,
          tw: 3 + Math.random() * 3,
          delay: -Math.random() * 4,
          size: 6 + Math.random() * 3,
          drop: 5 + Math.random() * 7,
        };
      }),
    [],
  );

  if (!active) return null;

  return (
    <>
      {/* Nieve fina y lenta */}
      <div className="christmas-snow fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
        {snow.map((s) => (
          <span
            key={s.id}
            className="christmas-flake"
            style={
              {
                left: `${s.left}%`,
                "--fall": `${s.fall}s`,
                "--delay": `${s.delay}s`,
              } as CSSProperties
            }
          >
            <span
              style={
                {
                  "--sway": `${s.sway}px`,
                  "--swayDur": `${s.swayDur}s`,
                } as CSSProperties
              }
            >
              {s.flake ? (
                <span
                  style={{
                    fontSize: `${s.size + 5}px`,
                    lineHeight: 1,
                    color: s.color,
                    opacity: s.opacity,
                  }}
                >
                  ❄
                </span>
              ) : (
                <span
                  className="block rounded-full bg-cream"
                  style={{
                    width: s.size,
                    height: s.size,
                    opacity: s.opacity,
                    boxShadow: "0 0 5px rgba(244,238,226,0.7)",
                  }}
                />
              )}
            </span>
          </span>
        ))}
      </div>

      {/* Guirnalda de luces cálidas */}
      <div
        className="christmas-lights pointer-events-none fixed inset-x-0 top-0 z-[52] h-12 overflow-visible"
        aria-hidden="true"
      >
        <div className="christmas-garland relative h-full w-full">
          <div className="absolute inset-x-0 top-[10px] h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
          {lights.map((l) => (
            <span
              key={l.id}
              className="absolute top-[10px] flex flex-col items-center"
              style={{ left: `${l.left}%`, transform: "translateX(-50%)" }}
            >
              <span className="block w-px bg-gold/35" style={{ height: `${l.drop}px` }} />
              <span
                className="christmas-bulb block rounded-full"
                style={
                  {
                    width: l.size,
                    height: l.size,
                    background: l.color,
                    color: l.color,
                    boxShadow: `0 0 7px ${l.color}`,
                    "--tw": `${l.tw}s`,
                    "--delay": `${l.delay}s`,
                  } as CSSProperties
                }
              />
            </span>
          ))}
        </div>
      </div>

      {/* Mensaje de entrada "Feliz Navidad" */}
      <GreetingMessage />
    </>
  );
}
