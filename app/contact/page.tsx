"use client";

import * as React from "react";
import { ArrowUpRight, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { STORE_INFO } from "@/lib/products";

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [sent, setSent] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const text = encodeURIComponent(
      `Hi M4M Made For Men,\nMy name is ${name} (${phone}).\n${message}`,
    );
    window.open(`https://wa.me/${STORE_INFO.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D62839]">
          Visit or Enquire · {STORE_INFO.city}
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
          Contact {STORE_INFO.name}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Drop by our Pupri store near Style Bazaar Mall or reach out directly on call, WhatsApp, or Instagram.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-6">
          <div className="divide-y divide-border border border-border bg-card text-sm">
            <div className="flex items-start gap-3 p-5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#D62839]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Store Address
                </p>
                <p className="mt-1 font-medium">{STORE_INFO.address}</p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  Plus Code: {STORE_INFO.plusCode}
                </p>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-[#D62839] underline underline-offset-4"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 p-5">
              <Phone className="mt-0.5 size-4 shrink-0 text-[#D62839]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Phone (Google Verified)
                </p>
                <a href={`tel:${STORE_INFO.phoneTel}`} className="mt-1 block font-mono font-medium hover:underline">
                  {STORE_INFO.phone}
                </a>
                <p className="mt-0.5 text-xs text-muted-foreground">{STORE_INFO.hoursNote}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-5">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-[#D62839]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  WhatsApp Orders &amp; Enquiry
                </p>
                <a
                  href={`https://wa.me/${STORE_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-mono font-medium hover:underline"
                >
                  {STORE_INFO.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 p-5">
              <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-[#D62839]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Instagram
                </p>
                <a
                  href={STORE_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-medium hover:underline"
                >
                  {STORE_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 border border-border bg-card p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Send WhatsApp Enquiry
            </h2>
            {sent ? (
              <div className="flex items-center gap-2 border border-foreground/20 bg-muted/40 px-3 py-2.5 text-xs">
                <Check className="size-4 text-[#D62839]" />
                <span>WhatsApp chat opened with your enquiry!</span>
              </div>
            ) : null}
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="h-10 border border-border bg-background px-3 text-xs focus:border-foreground focus:outline-none"
              />
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile number"
                className="h-10 border border-border bg-background px-3 text-xs focus:border-foreground focus:outline-none"
              />
            </div>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about a shirt, oversized tee, kurta set, sherwani, size availability, or offer..."
              className="w-full border border-border bg-background p-3 text-xs focus:border-foreground focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 border border-foreground bg-foreground py-3 text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors hover:bg-transparent hover:text-foreground cursor-pointer"
            >
              <MessageCircle className="size-3.5" />
              Send on WhatsApp
            </button>
          </form>
        </div>

        <div className="overflow-hidden border border-border bg-muted/40">
          <iframe
            title="M4M Made For Men Pupri Location Map"
            src={STORE_INFO.mapsEmbedUrl}
            className="h-[420px] w-full border-0 lg:h-full lg:min-h-[540px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </main>
  );
}
