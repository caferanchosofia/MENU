import { VENUES, itemPriceLabel } from "../data/menu";
import { scrollToPrices } from "../utils/navigation";
import { ArrowRightIcon, SparkleIcon } from "./Icons";

const PIZZA_RANCH_LOGO = "/pizza-ranch-logo.png";

function PizzaSliceArt({ index }: { index: number }) {
  const toppings = ["#e63946", "#f4a261", "#8ab17d", "#c1121f", "#f4d35e"];
  const topping = toppings[index % toppings.length];

  return (
    <svg
      viewBox="0 0 120 120"
      className="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
      aria-hidden="true"
    >
      <path
        d="M17 17 103 41 60 109Z"
        fill="#f6c453"
        stroke="#ffe8a3"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M17 17c23 4 54 12 86 24"
        fill="none"
        stroke="#d99a35"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path d="M29 29 94 45 60 94Z" fill="#e76f51" opacity="0.92" />
      <circle cx="48" cy="43" r="7" fill={topping} />
      <circle cx="72" cy="55" r="6" fill="#f4d35e" />
      <circle cx="51" cy="70" r="5" fill="#8ab17d" />
      <circle cx="72" cy="75" r="4" fill={topping} />
      <path d="M38 53c5-4 9-4 14 0M67 37c4-3 8-2 11 2" fill="none" stroke="#fff1c7" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

export function PizzaMenu() {
  const pizzaVenue = VENUES.find((venue) => venue.id === "pizza");
  if (!pizzaVenue || pizzaVenue.categories.length === 0) return null;
  const category = pizzaVenue.categories[0]!;

  return (
    <section
      id="carta"
      className="relative scroll-mt-[96px] overflow-hidden bg-[#0b0a09] py-10 text-[#fff7e8] lg:scroll-mt-[112px] lg:py-16"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(230,57,70,0.22),transparent_68%)]" />
        <div className="absolute -right-32 bottom-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(246,196,83,0.14),transparent_68%)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:32px_32px]" />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <img
            src={PIZZA_RANCH_LOGO}
            alt="Pizza Ranch, sabor artesanal"
            className="h-auto w-full object-contain"
            loading="eager"
          />

          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f6c453]">
              Menú independiente · Sabor artesanal
            </p>
            <h2 className="mt-3 font-display text-[3rem] leading-[0.95] text-[#fff7e8] sm:text-[4.5rem]">
              Pizza <span className="italic text-[#f6c453]">Ranch</span>
            </h2>
            <p className="mt-4 max-w-md font-sans text-[15px] font-light leading-relaxed text-[#fff7e8]/65">
              Pizzas al horno con sabores para compartir. Una carta propia, con su
              identidad y sus precios.
            </p>
            <button
              type="button"
              onClick={scrollToPrices}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e63946] px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#f06470]"
            >
              Ver precios
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div id="precios" className="mt-10 scroll-mt-[120px] lg:mt-14 lg:scroll-mt-[150px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#f6c453]/20 pb-5">
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e63946]">
                {category.kicker}
              </p>
              <h3 className="mt-2 font-display text-[2.2rem] leading-none text-[#fff7e8] sm:text-[2.8rem]">
                {category.name}
              </h3>
              <p className="mt-2 max-w-xl font-sans text-[13px] font-light leading-relaxed text-[#fff7e8]/55">
                {category.blurb}
              </p>
            </div>
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#f6c453]/70">
              Precios en lempiras · L.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {category.items.map((item, index) => (
              <article
                key={item.id}
                className="group relative overflow-hidden rounded-[24px] border border-[#f6c453]/15 bg-[#171311] p-4 transition hover:border-[#e63946]/60 hover:bg-[#211814] sm:p-5"
              >
                <div className="flex items-center gap-3">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={`Pizza artesanal ${item.name}`}
                      className="h-24 w-24 shrink-0 rounded-[18px] border border-[#f6c453]/20 object-cover shadow-[0_12px_28px_-16px_rgba(0,0,0,0.9)] sm:h-28 sm:w-28"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <PizzaSliceArt index={index} />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f6c453]/60">
                      Pizza {String(index + 1).padStart(2, "0")}
                    </p>
                    <h4 className="mt-1 font-display text-[1.65rem] leading-tight text-[#fff7e8]">
                      {item.name}
                    </h4>
                    {item.description ? (
                      <p className="mt-1 font-sans text-[12px] font-light leading-relaxed text-[#fff7e8]/50">
                        {item.description}
                      </p>
                    ) : null}
                    {item.tag ? (
                      <span className="mt-3 inline-flex rounded-full border border-[#e63946]/40 bg-[#e63946]/10 px-2.5 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f6c453]">
                        {item.tag}
                      </span>
                    ) : null}
                  </div>
                  <p className="shrink-0 self-start pt-1 font-sans text-[18px] font-semibold tabular-nums text-[#f6c453]">
                    {itemPriceLabel(item)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#f6c453]/15 pt-5">
          <p className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.14em] text-[#fff7e8]/45">
            <SparkleIcon className="h-4 w-4 text-[#f6c453]" />
            Pizza Ranch · Sabor artesanal
          </p>
          <p className="font-sans text-[11px] text-[#fff7e8]/45">
            Rancho Sofía · Ocho cartas
          </p>
        </div>
      </div>
    </section>
  );
}
