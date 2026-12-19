"use client";

import * as React from "react";
import { ChevronDown, Check } from "lucide-react";

const REVIEWS = [
  {
    quote: "Finally a heavyweight tee that holds its collar after ten washes. The bone colour looks even better in daylight.",
    author: "Rohan K.",
    city: "Mumbai",
    item: "Heavyweight tee · Bone",
  },
  {
    quote: "The olive lambswool cardigan drapes cleanly over an oxford without feeling bulky. Packaging felt genuinely thoughtful.",
    author: "Siddharth M.",
    city: "Bengaluru",
    item: "Knit cardigan · Olive",
  },
  {
    quote: "Ordered the Maestiq hoodie and ochre oversized tee with M4M20 — arrived in 48 hours and sizing was spot-on.",
    author: "Kabir S.",
    city: "Delhi",
    item: "Hoodie · Maestiq",
  },
];

const FAQS = [
  {
    q: "How do M4M sizes fit?",
    a: "Most pieces follow a regular studio fit true to size. The Oversized tee · CCgather has a dropped shoulder and boxy cut — size down once if you prefer a closer fit.",
  },
  {
    q: "How fast is shipping and can I exchange a size?",
    a: "Orders ship within 24 hours with express delivery (free over $150, otherwise $12). Unworn pieces with tags attached can be exchanged or returned within 14 days.",
  },
  {
    q: "How do promo codes work?",
    a: "Use M4M20 for 20% off orders above $120, or FIRST10 for 10% off your first order with no minimum spend. Enter the code inside your shopping bag or on the checkout page.",
  },
  {
    q: "Are Cash on Delivery and UPI supported?",
    a: "Yes — checkout supports Cards (Visa, Mastercard, RuPay), UPI (GPay, PhonePe, Paytm), and Pay on Delivery.",
  },
];

export function TrustSection() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
      {/* Reviews */}
      <div>
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-border/80 pb-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D62839]">
              Verified Wearers
            </p>
            <h2 className="mt-1 text-xl font-medium tracking-tight sm:text-2xl">
              Worn in the real world
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">4.9 / 5 avg</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.author} className="flex flex-col justify-between gap-4 border-b border-border/70 pb-5 md:border-b-0 md:pb-0">
              <blockquote className="text-sm leading-relaxed text-foreground">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{r.author}</span> · {r.city}
                <span className="block pt-0.5 text-[11px]">{r.item}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* FAQ + Newsletter */}
      <div className="mt-16 grid gap-12 border-t border-border/80 pt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Common Questions
          </p>
          <h3 className="mt-1 text-xl font-medium tracking-tight">
            Sizing, shipping &amp; returns
          </h3>

          <div className="mt-6 divide-y divide-border/80 border-y border-border/80">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-foreground cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <p className="pb-4 pr-6 text-xs leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between border border-border bg-card p-6 sm:p-8">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D62839]">
              Drop 02 Access
            </p>
            <h3 className="mt-2 text-2xl font-medium tracking-tight">
              Get first pick on the next rail.
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Private early-access links, restock alerts, and an instant 10% welcome code (<span className="font-mono font-semibold text-foreground">FIRST10</span>) straight to your inbox.
            </p>
          </div>

          {subscribed ? (
            <div className="mt-6 flex items-center gap-2 border border-foreground/20 bg-muted/50 px-4 py-3 text-xs font-medium text-foreground">
              <Check className="size-4 text-[#D62839]" />
              <span>You&apos;re on the list. Use FIRST10 for 10% off today.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <input
                type="email"
                name="newsletter-email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for Drop 02 early access"
                className="h-10 flex-1 border border-border bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 shrink-0 border border-foreground bg-foreground px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-background transition-colors hover:bg-transparent hover:text-foreground cursor-pointer"
              >
                Join list
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
