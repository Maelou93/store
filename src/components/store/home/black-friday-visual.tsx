import Link from "next/link";

/**
 * Visuel graphique "Black Friday" affiché dans la section Hero.
 * 100 % CSS/SVG : aucun asset externe, léger et net sur tous les écrans.
 */
export default function BlackFridayVisual() {
  return (
    <>
      {/* Bandeau diagonal défilant en haut du hero */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 z-20 overflow-hidden bg-[#E8D9C5] text-zinc-950"
      >
        <div className="flex w-max animate-[bf-marquee_28s_linear_infinite] whitespace-nowrap py-2 text-[11px] font-black uppercase tracking-[0.35em]">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="mx-6 flex items-center gap-6">
              Black Friday
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-zinc-950" />
              Offres limitées
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-zinc-950" />
            </span>
          ))}
        </div>
      </div>

      {/* Dégradé de fond pour la lisibilité */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_75%_35%,rgba(232,217,197,0.14),transparent_55%),linear-gradient(to_top,rgba(0,0,0,0.75),transparent_60%)]"
      />

      {/* Grand titre graphique */}
      <div className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center md:justify-end md:pr-[6vw]">
        <div className="relative select-none text-center md:text-right">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.5em] text-[#E8D9C5] md:text-xs">
            Événement exclusif
          </p>

          <div className="font-black uppercase leading-[0.82] tracking-tighter">
            <span className="block text-[22vw] text-white md:text-[9.5vw]">
              Black
            </span>
            <span
              className="block text-[22vw] text-transparent md:text-[9.5vw]"
              style={{ WebkitTextStroke: "2px #E8D9C5" }}
            >
              Friday
            </span>
          </div>

          {/* CTA centré sous le titre */}
          <div className="pointer-events-auto mt-6 flex justify-center md:mt-8">
            <Link
              href="/categories/femmes/derniere-chance"
              className="inline-flex items-center gap-3 bg-[#E8D9C5] px-6 py-3 text-xs font-black uppercase tracking-[0.25em] text-zinc-950 transition-colors hover:bg-white"
            >
              Découvrir les offres
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bf-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </>
  );
}
