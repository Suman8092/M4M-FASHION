"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Copy, ArrowRight } from "lucide-react";
import { STORE_INFO } from "@/lib/products";

const DEALS = [
  {
    eyebrow: "Welcome Offer",
    title: "10% off your first purchase",
    desc: "Valid across shirts, t-shirts, hoodies & knitwear.",
    code: "M4M10",
  },
  {
    eyebrow: "Bundle Deal",
    title: "Flat 20% off orders ₹2,500+",
    desc: "Stack tees, polos & shirts in one bag and save.",
    code: "M4M20",
  },
  {
    eyebrow: "Wedding & Ethnic",
    title: "Kurta sets, Sherwani & 3-Piece",
    desc: "Jodhpuri suits & festive wear now in-store at Pupri.",
    href: "/contact",
    cta: "Enquire in-store",
  },
];

export function DealsSection() {
  const [copied, setCopied] = React.useState<string | null>(null);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard errors
    }
    setCopied(code);
    window.setTimeout(() => setCopied((c) => (c === code ? null : c)), 1600);
  };

  return (
    <section id="offers" className="border-y border-border/80 bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D62839]">
              Deals &amp; Offers · {STORE_INFO.city}
            </p>
            <h2 className="mt-1 text-xl font-medium tracking-tight sm:text-2xl">
              Live store &amp; online savings
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground"
          >
            View all offers in shop <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid divide-y divide-border/80 border-y border-border/80 md:grid-cols-3 md:divide-x md:divide-y-0">
          {DEALS.map((deal) => (
            <div
              key={deal.title}
              className="flex flex-col justify-between gap-4 py-5 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {deal.eyebrow}
                </p>
                <h3 className="mt-1.5 text-base font-medium tracking-tight text-foreground">
                  {deal.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {deal.desc}
                </p>
              </div>

              {deal.code ? (
                <button
                  type="button"
                  onClick={() => handleCopy(deal.code!)}
                  className="inline-flex w-fit items-center gap-2 border border-dashed border-foreground/40 bg-background px-3 py-1.5 font-mono text-xs font-semibold tracking-wider text-foreground transition-colors hover:border-foreground cursor-pointer"
                >
                  <span>{deal.code}</span>
                  {copied === deal.code ? (
                    <span className="inline-flex items-center gap-1 font-sans text-[10px] font-medium uppercase tracking-wider text-[#D62839]">
                      <Check className="size-3" /> Copied
                    </span>
                  ) : (
                    <Copy className="size-3 text-muted-foreground" aria-hidden="true" />
                  )}
                </button>
              ) : (
                <Link
                  href={deal.href!}
                  className="inline-flex w-fit items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#D62839] hover:underline underline-offset-4"
                >
                  {deal.cta} <ArrowRight className="size-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
