import { useEffect, useMemo, useState } from "react";
import {
  ALL_ITEMS,
  VENUES,
  itemPriceLabel,
  priceLabel,
  type VenueId,
} from "../data/menu";
import { useStore } from "../store";
import { SectionTitle, Ornament } from "./Brand";
import {
  ArrowRightIcon,
  BikeIcon,
  BullIcon,
  CakeIcon,
  CoffeeIcon,
  CrepeIcon,
  GlassIcon,
  SearchIcon,
  SparkleIcon,
  XIcon,
} from "./Icons";

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function Tag({
  children,
  accent,
}: {
  children: React.ReactNode;
  accent: "gold" | "pink" | "mint" | "amber" | "wood";
}) {
  const tone =
    accent === "pink"
      ? "bg-pink/20 text-pink-deep"
      : accent === "mint"
        ? "bg-mint/20 text-mint-deep"
        : accent === "amber"
          ? "bg-amber/20 text-amber-deep"
          : accent === "wood"
            ? "bg-wood/20 text-wood-deep"
            : "bg-gold/20 text-gold-deep";
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] ${tone}`}
    >
      {children}
    </span>
  );
}

export function Menu() {
  const { venue, setVenue } = useStore();
  const activeVenue = VENUES.find((entry) => entry.id === venue) ?? VENUES[0];
  const [activeCategoryId, setActiveCategoryId] = useState(
    VENUES.find((entry) => entry.id === venue)!.categories[0].id,
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    const selected = VENUES.find((entry) => entry.id === venue);
    if (selected) {
      setActiveCategoryId(selected.categories[0].id);
    }
  }, [venue]);

  const activeCategory =
    activeVenue.categories.find((category) => category.id === activeCategoryId) ??
    activeVenue.categories[0];

  const results = useMemo(() => {
    const term = normalize(query.trim());
    if (!term) return [];
    return ALL_ITEMS.filter((item) =>
      normalize(
        `${item.name} ${item.description ?? ""} ${item.categoryName} ${item.venueName}`,
      ).includes(term),
    );
  }, [query]);

  const accent = activeVenue.accent;
  const searching = query.trim().length > 0;

  const switchVenue = (id: VenueId) => {
    setVenue(id);
    setQuery("");
    document.getElementById("carta")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="carta" className="relative scroll-mt-[96px] bg-cream py-8 lg:scroll-mt-[112px] lg:py-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-60">
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.18),transparent_68%)]" />
        <div className="absolute -right-52 top-[42%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(236,111,166,0.14),transparent_68%)]" />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="lg:hidden">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">Nuestra carta</p>
            <h2 className="mt-1 font-display text-[2rem] leading-tight text-ink">Las cinco cartas</h2>
          </div>
          <div className="hidden lg:block"><SectionTitle
            kicker="Nuestra carta"
            title={
              <>
                Cinco locales.
                <br />
                <span className="italic text-gold-deep">Cinco cartas.</span>
              </>
            }
            description="Café Rancho Sofía, La Crêpe, Repostería Bikery, Restaurante El Torazo y Cowbar. Elige el local y mira su menú."
          /></div>

          <div className="w-full shrink-0 lg:w-[360px]">
            <label className="relative block">
              <span className="sr-only">Buscar en la carta</span>
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Busca sopa, taco, latte, brownie…"
                className="h-[54px] w-full rounded-full border border-ink/15 bg-cream-2 pl-11 pr-11 font-sans text-[16px] text-ink placeholder:text-ink/35 transition-colors focus:border-gold-deep focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-ink/5 text-ink/60 hover:bg-ink/10"
                >
                  <XIcon className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </label>
            <p className="mt-2.5 pl-2 font-sans text-[11px] text-ink/50">
              Precios en Lempiras · L.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-10 lg:grid-cols-5">
          {VENUES.map((entry) => {
            const active = entry.id === venue;
            const label =
              entry.id === "cafe"
                ? "Café"
                : entry.id === "crepe"
                  ? "La Crêpe"
                  : entry.id === "bikery"
                    ? "Bikery"
                    : entry.id === "cowbar"
                      ? "Cowbar"
                      : "El Torazo";
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => switchVenue(entry.id)}
                aria-pressed={active}
                aria-label={entry.name}
                className={`flex min-h-[58px] items-center gap-2 rounded-2xl border px-2.5 py-2 text-left transition-all sm:min-h-[84px] sm:px-4 ${
                  active
                    ? entry.id === "crepe"
                      ? "border-pink-deep bg-pink-deep text-cream"
                      : entry.id === "bikery"
                        ? "border-mint-deep bg-mint-deep text-cream"
                        : entry.id === "torazo"
                          ? "border-amber-deep bg-amber-deep text-ink"
                          : entry.id === "cowbar"
                            ? "border-wood-deep bg-wood-deep text-cream"
                            : "border-ink bg-ink text-cream"
                    : "border-ink/12 bg-cream-2 text-ink hover:border-ink/35 hover:bg-white"
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 sm:h-11 sm:w-11 place-items-center rounded-full border ${
                    active
                      ? entry.id === "torazo"
                        ? "border-ink/20 bg-ink/10 text-ink"
                        : "border-cream/25 bg-cream/10 text-cream"
                      : "border-ink/15 bg-cream text-ink/55"
                  }`}
                >
                  {entry.id === "cafe" ? (
                    <CoffeeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  ) : entry.id === "bikery" ? (
                    <BikeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  ) : entry.id === "torazo" ? (
                    <BullIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  ) : entry.id === "cowbar" ? (
                    <GlassIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  ) : (
                    <CrepeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.05rem] leading-tight sm:text-[1.4rem]">
                    {label}
                  </span>
                  <span
                    className={`mt-1 hidden sm:block font-sans text-[11px] ${
                      active
                        ? entry.id === "torazo"
                          ? "text-ink/60"
                          : "text-cream/70"
                        : "text-ink/45"
                    }`}
                  >
                    {entry.tagline}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {searching ? (
          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-gold-deep">Buscando en toda la carta</p>
                <h3 className="mt-2 text-[1.9rem] leading-tight text-ink">
                  “{query.trim()}” <span className="text-ink/35">· {results.length} resultados</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 font-sans text-[9.5px] uppercase tracking-[0.16em] text-ink/60 hover:border-ink/40 hover:text-ink"
              >
                <XIcon className="h-3.5 w-3.5" />
                Limpiar
              </button>
            </div>

            {results.length === 0 ? (
              <div className="mt-8 rounded-[22px] border border-ink/10 bg-cream-2 px-6 py-14 text-center">
                <CoffeeIcon className="mx-auto h-8 w-8 text-gold-deep" />
                <p className="mt-4 font-display text-2xl text-ink">
                  No encontramos “{query.trim()}”.
                </p>
                <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-ink/55">
                  Prueba con latte, crepa, brownie, sopa o el nombre de otro plato.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-coal"
                >
                  Ver toda la carta
                </button>
              </div>
            ) : (
              <div className="mt-7 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {results.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-[18px] border border-ink/10 bg-cream-2 p-4 transition-colors hover:border-gold-deep/40 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[12px] font-medium text-ink/45">
                        {item.categoryName}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 font-sans text-[11px] font-medium ${
                          item.venueId === "crepe"
                            ? "bg-pink/15 text-pink-deep"
                            : item.venueId === "bikery"
                              ? "bg-mint/15 text-mint-deep"
                              : item.venueId === "torazo"
                                ? "bg-amber/15 text-amber-deep"
                                : item.venueId === "cowbar"
                                  ? "bg-wood/15 text-wood-deep"
                                  : "bg-gold/20 text-gold-deep"
                        }`}
                      >
                        {item.venueName}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-[1.5rem] leading-tight text-ink">{item.name}</h4>
                    {item.description ? (
                      <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-ink/55">
                        {item.description}
                      </p>
                    ) : null}
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                      <p className="font-sans text-[17px] font-semibold text-ink">
                        {itemPriceLabel(item)}
                      </p>
                      {item.variants ? (
                        <div className="flex flex-wrap gap-1.5">
                          {item.variants.map((variant) => (
                            <span
                              key={variant.label}
                              className="rounded-full border border-ink/15 px-3 py-1.5 font-sans text-[13px] font-medium text-ink/70"
                            >
                              {variant.label} · {priceLabel(variant.price)}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="sticky top-[96px] z-30 -mx-5 mt-8 border-y border-ink/10 bg-cream/95 backdrop-blur-md sm:-mx-6 lg:top-[112px] lg:-mx-10">
              <div className="no-scrollbar flex items-center gap-1 overflow-x-auto px-5 sm:px-6 lg:px-10">
                {activeVenue.categories.map((category) => {
                  const active = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategoryId(category.id)}
                      className={`relative shrink-0 whitespace-nowrap px-3.5 py-3.5 font-sans text-[13px] font-medium tracking-[0.04em] transition-colors ${
                        active ? "text-ink" : "text-ink/45 hover:text-ink/80"
                      }`}
                    >
                      {category.name}
                      <span
                        className={`absolute inset-x-2 -bottom-px h-[3px] rounded-full transition-all ${
                          active
                            ? accent === "pink"
                              ? "bg-pink-deep"
                              : accent === "mint"
                                ? "bg-mint-deep"
                                : accent === "amber"
                                  ? "bg-amber-deep"
                                  : accent === "wood"
                                    ? "bg-wood-deep"
                                    : "bg-gold-deep"
                            : "bg-transparent"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div key={`${activeVenue.id}-${activeCategory.id}`} className="mt-6 grid animate-fade-up gap-6 lg:mt-9 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
              <aside className="hidden lg:block">
                <div className="lg:sticky lg:top-[124px]">
                  <div className="relative overflow-hidden rounded-[26px] bg-ink">
                    <img
                      src={activeCategory.image}
                      alt={activeCategory.imageAlt}
                      className="h-[140px] w-full object-cover sm:h-[200px] lg:h-[430px]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                    <span
                      className={`absolute left-5 top-5 rounded-full border px-3 py-1.5 font-sans text-[8.5px] font-medium uppercase tracking-[0.18em] backdrop-blur-md ${
                        accent === "pink"
                          ? "border-pink/40 bg-pink/15 text-pink-soft"
                          : accent === "mint"
                            ? "border-mint/40 bg-mint/15 text-mint-soft"
                            : accent === "amber"
                              ? "border-amber/40 bg-amber/15 text-amber-soft"
                              : accent === "wood"
                                ? "border-wood/40 bg-wood/15 text-wood-soft"
                                : "border-gold/40 bg-gold/15 text-gold-light"
                      }`}
                    >
                      {activeCategory.kicker}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                      <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-cream/55">
                        {activeVenue.name}
                      </p>
                      <h3 className="mt-1 text-[1.45rem] leading-[0.98] text-cream lg:mt-2 lg:text-[2.1rem]">
                        {activeCategory.name}
                      </h3>
                      <p className="mt-2 hidden max-w-xs text-[14px] leading-relaxed text-cream/70 lg:block">
                        {activeCategory.blurb}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-3 rounded-2xl border border-ink/10 bg-cream-2 px-4 py-3.5">
                    <SparkleIcon
                      className={`h-4 w-4 shrink-0 ${
                        accent === "pink"
                          ? "text-pink-deep"
                          : accent === "mint"
                            ? "text-mint-deep"
                            : accent === "amber"
                              ? "text-amber-deep"
                              : accent === "wood"
                                ? "text-wood-deep"
                                : "text-gold-deep"
                      }`}
                    />
                    <p className="font-sans text-[13px] leading-relaxed text-ink/60">
                      {activeCategory.items.length} opciones · pedí en barra o en tu mesa.
                    </p>
                  </div>
                </div>
              </aside>

              <div className="order-1 lg:order-2">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-3">
                  <div>
                    <p className="font-sans text-[12px] text-ink/45">{activeCategory.kicker}</p>
                    <h3 className="mt-1 text-[1.85rem] leading-none text-ink lg:text-[2.4rem]">
                      {activeCategory.name}
                    </h3>
                  </div>
                  <p className="pb-1 font-sans text-[12px] text-ink/45">Lempiras · L.</p>
                </div>

                <ul className="mt-1 divide-y divide-ink/10">
                  {activeCategory.items.map((item) => (
                    <li key={item.id} className="py-1">
                      <div className="group py-3.5">
                        <div className="flex items-start gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-display text-[1.5rem] leading-tight text-ink sm:text-[1.7rem]">
                                {item.name}
                              </h4>
                              {item.tag ? <Tag accent={accent}>{item.tag}</Tag> : null}
                            </div>
                            {item.description ? (
                              <p className="mt-1.5 text-[14px] leading-relaxed text-ink/55">
                                {item.description}
                              </p>
                            ) : null}
                          </div>
                          <span className="shrink-0 pt-1 font-sans text-[17px] font-semibold tabular-nums text-ink sm:text-[18px]">
                            {itemPriceLabel(item)}
                          </span>
                        </div>

                        {item.variants ? (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {item.variants.map((variant) => (
                              <span
                                key={variant.label}
                                className="rounded-full border border-ink/15 bg-cream-2 px-3.5 py-1.5 font-sans text-[13px] font-medium text-ink/80"
                              >
                                {variant.label} · {priceLabel(variant.price)}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {activeVenue.categories
                    .filter((category) => category.id !== activeCategory.id)
                    .slice(0, 2)
                    .map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setActiveCategoryId(category.id)}
                        className="group flex items-center gap-3 rounded-2xl border border-ink/12 bg-cream-2 p-2.5 text-left transition-colors hover:border-ink/30 hover:bg-white"
                      >
                        <img
                          src={category.image}
                          alt=""
                          className="h-14 w-14 shrink-0 rounded-xl object-cover"
                          loading="lazy"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block font-sans text-[11px] text-ink/40">
                            Sigue explorando
                          </span>
                          <span className="mt-0.5 block truncate font-display text-[1.2rem] text-ink">
                            {category.name}
                          </span>
                        </span>
                        <ArrowRightIcon className="mr-1 h-4 w-4 shrink-0 text-ink/30 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    ))}
                </div>

                <p className="mt-5 flex items-center gap-2 font-sans text-[13px] text-ink/45">
                  <SparkleIcon className="h-3 w-3 text-gold-deep" />
                  ¿Alergias o algún ajuste? Avísanos en barra y lo preparamos contigo.
                </p>
              </div>
            </div>

            <div className="mt-14 flex flex-col items-center gap-4 border-t border-ink/10 pt-9 text-center">
              <Ornament tone="dark" />
              <p className="font-display text-[1.5rem] italic text-ink/60">
                Hecho despacio, servido con cariño.
              </p>
              <button
                type="button"
                onClick={() => {
                  const index = VENUES.findIndex((entry) => entry.id === venue);
                  switchVenue(VENUES[(index + 1) % VENUES.length].id);
                }}
                className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  venue === "cafe"
                    ? "bg-pink-deep text-cream hover:bg-pink"
                    : venue === "crepe"
                      ? "bg-mint-deep text-cream hover:bg-mint"
                      : venue === "bikery"
                        ? "bg-amber-deep text-ink hover:bg-amber"
                        : venue === "torazo"
                          ? "bg-wood-deep text-cream hover:bg-wood"
                          : "bg-ink text-cream hover:bg-coal"
                }`}
              >
                {venue === "cafe" ? (
                  <CrepeIcon className="h-4 w-4" />
                ) : venue === "crepe" ? (
                  <CakeIcon className="h-4 w-4" />
                ) : venue === "bikery" ? (
                  <BullIcon className="h-4 w-4" />
                ) : venue === "torazo" ? (
                  <GlassIcon className="h-4 w-4" />
                ) : (
                  <CoffeeIcon className="h-4 w-4" />
                )}
                {venue === "cafe"
                  ? "Ir a la carta de La Crêpe"
                  : venue === "crepe"
                    ? "Ir a Repostería Bikery"
                    : venue === "bikery"
                      ? "Ir a Restaurante El Torazo"
                      : venue === "torazo"
                        ? "Ir a Cowbar"
                        : "Ir a Café Rancho Sofía"}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
