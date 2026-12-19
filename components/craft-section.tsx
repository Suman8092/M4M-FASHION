import Link from "next/link";

const SPECS = [
  {
    index: "01",
    label: "Textiles",
    value: "240–400 gsm organic combed cotton & lambswool",
    note: "Pre-shrunk, piece-dyed, and brushed in small mill runs.",
  },
  {
    index: "02",
    label: "Finishing",
    value: "Tonal embroidery, puff print & corozo buttons",
    note: "Reinforced shoulder seams and double-ribbed collars.",
  },
  {
    index: "03",
    label: "Dispatch",
    value: "24-hour dispatch · 14-day unworn returns",
    note: "Packed in plastic-free kraft paper; complimentary shipping over $150.",
  },
];

export function CraftSection() {
  return (
    <section id="craft" className="w-full bg-[#141414] text-[#f2f1ee] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:items-center">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D62839]">
                M4M Studio · Wear the Trend
              </p>
              <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight text-[#f2f1ee] sm:text-4xl">
                Cut sharp for men. Built to hold its shape off the rail.
              </h2>
              <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-[#8d8d8a]">
                Every Made For Men piece is produced in focused drops across heavyweight jersey, breathable piqué, brushed oxford, and lambswool knitwear — made for everyday rotation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                href="/#collection"
                className="border border-[#f2f1ee] bg-[#f2f1ee] px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#141414] transition-colors hover:bg-transparent hover:text-[#f2f1ee]"
              >
                Explore all 10 pieces
              </Link>
              <Link
                href="/product/cardigan-olive"
                className="text-xs font-medium tracking-[0.14em] uppercase text-[#8d8d8a] underline-offset-4 hover:text-[#f2f1ee] hover:underline"
              >
                Inspect knitwear →
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="overflow-hidden border border-white/10 bg-[#141414]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/m4m-emblem.jpg"
                alt="Made For Men (M4M) — Wear the Trend brand emblem"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="grid divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {SPECS.map((spec) => (
                <div key={spec.index} className="py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-[#8d8d8a]">
                    <span>{spec.label}</span>
                    <span>{spec.index}</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#f2f1ee]">{spec.value}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#8d8d8a]">{spec.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
