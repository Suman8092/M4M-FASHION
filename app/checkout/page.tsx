"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock, MessageCircle } from "lucide-react";
import { STORE_INFO, formatINR } from "@/lib/products";
import { useStore, type Invoice } from "@/components/store-provider";

type PaymentMethod = "UPI" | "Card" | "COD";

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    promo,
    discount,
    applyPromo,
    removePromo,
    freeShippingThreshold,
    shippingFee,
    recordInvoice,
    clearCart,
  } = useStore();

  const [promoInput, setPromoInput] = React.useState("");
  const [promoMsg, setPromoMsg] = React.useState<{ ok: boolean; text: string } | null>(null);
  const [payment, setPayment] = React.useState<PaymentMethod>("UPI");
  const [completedInvoice, setCompletedInvoice] = React.useState<Invoice | null>(null);
  const [form, setForm] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const shipping = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : shippingFee;
  const total = Math.max(0, subtotal - discount) + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const inv = recordInvoice({
      channel: "Online",
      customerName: form.fullName.trim() || "Walk-in Customer",
      customerPhone: form.phone.trim(),
      paymentMode: payment,
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        sku: i.product.sku,
        size: i.size,
        colour: i.product.colourName,
        quantity: i.quantity,
        rate: i.product.price,
        cost: i.product.purchasePrice,
      })),
      subtotal,
      discount,
      promoCode: promo?.code,
      shipping,
      total,
    });
    setCompletedInvoice(inv);
    clearCart();
  };

  if (completedInvoice) {
    const waText = encodeURIComponent(
      `Hi ${completedInvoice.customerName},\n\nThank you for shopping with ${STORE_INFO.name} – ${STORE_INFO.tagline}.\nInvoice: ${completedInvoice.id}\nAmount: ${formatINR(completedInvoice.total)}\n\nWe look forward to seeing you again!`,
    );
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <CheckCircle2 className="size-10 text-foreground" />
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#D62839]">
          Invoice Generated · {completedInvoice.id}
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">
          Thank you, {completedInvoice.customerName}.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Total paid/due: <strong className="font-mono text-foreground">{formatINR(completedInvoice.total)}</strong> via {completedInvoice.paymentMode}. Stock has been deducted and this invoice is now live in BillZila Sales &amp; Invoices.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-foreground bg-foreground px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-transparent hover:text-foreground"
          >
            <MessageCircle className="size-3.5" />
            Share on WhatsApp
          </a>
          <Link
            href="/admin"
            className="border border-border px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-foreground hover:bg-accent"
          >
            View in BillZila POS
          </Link>
          <Link
            href="/"
            className="border border-border px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground"
          >
            Back to rail
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Back to store
      </Link>

      <h1 className="mt-6 text-3xl font-medium tracking-tight">Checkout</h1>

      {items.length === 0 ? (
        <div className="mt-8 border border-dashed border-border p-12 text-center">
          <p className="text-sm font-medium">Your bag is currently empty.</p>
          <Link
            href="/#collection"
            className="mt-4 inline-block border border-foreground bg-foreground px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-background"
          >
            Browse the collection
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="space-y-8">
            <section className="border border-border bg-card p-6">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                1 · Customer &amp; Shipping Details
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs font-medium sm:col-span-2">
                  Full name
                  <input
                    required
                    name="fullName"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Aarav Sharma"
                    className="h-10 border border-border bg-background px-3 text-sm font-normal focus:border-foreground focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium">
                  Email
                  <input
                    required
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.in"
                    className="h-10 border border-border bg-background px-3 text-sm font-normal focus:border-foreground focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium">
                  Mobile Number
                  <input
                    required
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="h-10 border border-border bg-background px-3 text-sm font-normal focus:border-foreground focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium sm:col-span-2">
                  Street address
                  <input
                    required
                    name="address"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="14th Main, Indiranagar"
                    className="h-10 border border-border bg-background px-3 text-sm font-normal focus:border-foreground focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium">
                  City
                  <input
                    required
                    name="city"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Bengaluru"
                    className="h-10 border border-border bg-background px-3 text-sm font-normal focus:border-foreground focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium">
                  PIN code
                  <input
                    required
                    name="postalCode"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    placeholder="560038"
                    className="h-10 border border-border bg-background px-3 text-sm font-normal focus:border-foreground focus:outline-none"
                  />
                </label>
              </div>
            </section>

            <section className="border border-border bg-card p-6">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                2 · Payment Method
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { id: "UPI" as const, label: "UPI", sub: "GPay, PhonePe, Paytm" },
                  { id: "Card" as const, label: "Card", sub: "Visa, Mastercard, RuPay" },
                  { id: "COD" as const, label: "Pay on Delivery", sub: "Cash or UPI at door" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPayment(opt.id)}
                    aria-pressed={payment === opt.id}
                    className={`border p-3.5 text-left transition-colors cursor-pointer ${
                      payment === opt.id
                        ? "border-foreground bg-accent"
                        : "border-border hover:border-foreground/40"
                    }`}
                  >
                    <p className="text-sm font-medium">{opt.label}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <aside className="h-fit border border-border bg-card p-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Order Summary
            </h2>

            <ul className="mt-4 divide-y divide-border">
              {items.map((item) => (
                <li key={`${item.product.id}-${item.size}`} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="size-12 shrink-0 overflow-hidden bg-muted/70">
                      {item.product.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.product.image} alt="" className="size-full object-contain p-1" />
                      ) : null}
                    </div>
                    <div>
                      <p className="font-medium leading-tight">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Size {item.size} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-medium">{formatINR(item.product.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-border pt-4">
              {promo ? (
                <div className="flex items-center justify-between border border-dashed border-[#D62839]/50 bg-background px-3 py-2 text-xs">
                  <span>
                    <strong className="font-mono text-[#D62839]">{promo.code}</strong> ({promo.percent}% off)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removePromo();
                      setPromoMsg(null);
                    }}
                    className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="checkout-promo"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Coupon (M4M10 / M4M20)"
                      aria-label="Coupon code"
                      className="h-9 flex-1 border border-border bg-background px-3 font-mono text-xs uppercase placeholder:normal-case placeholder:font-sans focus:border-foreground focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const res = applyPromo(promoInput);
                        setPromoMsg({ ok: res.ok, text: res.message });
                        if (res.ok) setPromoInput("");
                      }}
                      className="h-9 border border-foreground px-3.5 text-[10px] font-medium uppercase tracking-wider hover:bg-foreground hover:text-background cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {promoMsg ? (
                    <p className={`mt-1.5 text-[11px] ${promoMsg.ok ? "text-foreground" : "text-[#D62839]"}`}>
                      {promoMsg.text}
                    </p>
                  ) : null}
                </div>
              )}
            </div>

            <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-mono">{formatINR(subtotal)}</dd>
              </div>
              {discount > 0 ? (
                <div className="flex justify-between text-[#D62839]">
                  <dt>Discount ({promo?.code})</dt>
                  <dd className="font-mono">-{formatINR(discount)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Express shipping</dt>
                <dd className="font-mono">{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
                <dt>Total (incl. GST)</dt>
                <dd className="font-mono">{formatINR(total)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-foreground bg-foreground px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-background transition-colors hover:bg-transparent hover:text-foreground cursor-pointer"
            >
              <Lock className="size-3.5" />
              Place order · {formatINR(total)}
            </button>
          </aside>
        </form>
      )}
    </div>
  );
}
