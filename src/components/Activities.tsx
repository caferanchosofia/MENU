export function ActivitiesRibbon() {
  return (
    <aside
      aria-label="Promoción de paseos en cuatrimoto"
      className="sticky top-[96px] z-40 border-y border-gold/35 bg-gradient-to-r from-[#241a0d] via-[#15120e] to-[#241a0d] shadow-[0_8px_28px_-16px_rgba(201,169,110,0.42)] backdrop-blur-md lg:top-[112px]"
    >
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:h-[60px] lg:px-10">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img
            src="/images/paseo-cuatrimotos-visitantes.jpg"
            alt=""
            aria-hidden="true"
            className="h-9 w-12 shrink-0 rounded-lg border border-gold/40 object-cover shadow-sm sm:h-10 sm:w-14"
            loading="lazy"
          />
          <div className="min-w-0 leading-tight">
            <p className="flex items-center gap-1.5 font-sans text-[8px] font-semibold uppercase tracking-[0.16em] text-gold-light sm:text-[9px]">
              <span className="rounded-full bg-gold px-1.5 py-0.5 text-[7px] font-bold tracking-[0.1em] text-ink sm:text-[8px]">
                Promo
              </span>
              Actividades
            </p>
            <p className="font-display text-[0.9rem] leading-[1.05] text-cream sm:text-[1.12rem]">
              Paseos en <span className="italic text-gold">cuatrimoto</span>
            </p>
          </div>
          <span className="hidden rounded-full border border-cream/20 px-2.5 py-1 font-sans text-[8px] uppercase tracking-[0.12em] text-cream/60 md:inline-flex">
            Foto de visitantes
          </span>
        </div>

        <p className="max-w-[104px] shrink-0 text-right font-sans text-[7.5px] font-semibold leading-[1.2] text-gold-light sm:max-w-none sm:text-[9px] sm:leading-normal">
          Consulta en el área de cuatrimotos o en el café.
        </p>
      </div>
    </aside>
  );
}
