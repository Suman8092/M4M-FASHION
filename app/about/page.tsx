import Link from "next/link";
import { MapPin, Phone, Star } from "lucide-react";
import { GOOGLE_REVIEWS, STORE_INFO } from "@/lib/products";

const OFFERINGS = [
  "Shirts (Casual, Formal, Printed, Checked)",
  "T-Shirts (Polo, Round Neck, Oversized)",
  "Jeans & Trousers (Slim, Regular, Chinos)",
  "Party Wear & Trendy Outfits",
  "Kurta Sets & Ethnic Wear",
  "Sherwani, Jodhpuri & 3-Piece Suits",
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D62839]">
            About Us · {STORE_INFO.city}
          </p>
          <h1 className="mt-3 text-balance text-3xl font-medium tracking-tight sm:text-5xl">
            {STORE_INFO.name}
          </h1>
          <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {STORE_INFO.tagline} · {STORE_INFO.hindiName}
          </p>

          <p className="mt-6 max-w-[58ch] text-sm leading-relaxed text-foreground/85 sm:text-base">
            {STORE_INFO.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="border border-foreground bg-foreground px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors hover:bg-transparent hover:text-foreground"
            >
              Browse Shop
            </Link>
            <Link
              href="/contact"
              className="border border-border px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground"
            >
              Visit Store
            </Link>
          </div>
        </div>

        <div className="overflow-hidden border border-border bg-[#141414]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/m4m-emblem.jpg"
            alt="M4M Made For Men — Wear the Trend"
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 text-[#f2f1ee]">
            <div className="p-4">
              <p className="flex items-center gap-1 font-mono text-xl font-semibold">
                <Star className="size-4 fill-[#D62839] text-[#D62839]" />
                {STORE_INFO.rating.toFixed(1)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#8d8d8a]">
                {STORE_INFO.reviewCount} verified Google reviews
              </p>
            </div>
            <div className="p-4">
              <p className="flex items-center gap-1 text-sm font-medium">
                <MapPin className="size-3.5 text-[#D62839]" /> Pupri, Bihar
              </p>
              <a
                href={`tel:${STORE_INFO.phoneTel}`}
                className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-[#8d8d8a] hover:text-[#f2f1ee]"
              >
                <Phone className="size-3" /> {STORE_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* What We Offer */}
      <section className="mt-16 border-t border-border pt-12">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
          In-Store Offerings
        </p>
        <h2 className="mt-1 text-2xl font-medium tracking-tight">Everything for everyday &amp; occasions</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OFFERINGS.map((item, i) => (
            <div key={item} className="border border-border bg-card p-4">
              <span className="font-mono text-[10px] text-[#D62839]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-1.5 text-sm font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Real Google Reviews */}
      <section className="mt-16 border-t border-border pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D62839]">
              Verified on Google
            </p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight">
              Rated {STORE_INFO.rating.toFixed(1)} ★ by {STORE_INFO.reviewCount} customers
            </h2>
          </div>
          <a
            href={STORE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Read all on Google Maps →
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {GOOGLE_REVIEWS.map((rev) => (
            <figure key={rev.author} className="flex flex-col justify-between gap-4 border border-border bg-card p-5">
              <div>
                <p className="font-mono text-xs text-[#D62839]">{"★".repeat(rev.rating)}</p>
                <blockquote className="mt-3 text-sm leading-relaxed text-foreground">
                  &ldquo;{rev.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="text-xs text-muted-foreground">
                <strong className="text-foreground">{rev.author}</strong> · Google Review
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
