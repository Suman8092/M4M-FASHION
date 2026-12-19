import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import ClothingRailHeroDemo from "@/components/product-rail-demo";
import { DealsSection } from "@/components/deals-section";
import { CollectionGrid } from "@/components/collection-grid";
import { GOOGLE_REVIEWS, STORE_INFO } from "@/lib/products";

export default function Home() {
  return (
    <main>
      <ClothingRailHeroDemo />
      <DealsSection />
      <CollectionGrid />

      <section className="border-t border-border/80 bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D62839]">
                <Star className="size-3 fill-[#D62839]" />
                {STORE_INFO.rating.toFixed(1)} Google Rating · {STORE_INFO.reviewCount} Reviews
              </p>
              <h2 className="mt-1 text-xl font-medium tracking-tight sm:text-2xl">
                Loved in Pupri, Bihar
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium uppercase tracking-[0.12em]">
              <Link href="/about" className="text-muted-foreground hover:text-foreground underline underline-offset-4">
                About M4M
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-1 text-foreground hover:text-[#D62839]">
                <MapPin className="size-3.5" /> Visit Store
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((r) => (
              <figure key={r.author} className="border border-border bg-background p-4">
                <p className="font-mono text-[11px] text-[#D62839]">{"★".repeat(r.rating)}</p>
                <blockquote className="mt-2 text-sm text-foreground">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-2 text-[11px] text-muted-foreground">
                  {r.author} · Verified Google Review
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
