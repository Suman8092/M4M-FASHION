"use client";

import * as React from "react";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { formatINR } from "@/lib/products";
import { useStore } from "@/components/store-provider";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeItem,
    updateQuantity,
    totalCount,
    subtotal,
    promo,
    discount,
    applyPromo,
    removePromo,
    freeShippingThreshold,
  } = useStore();

  const [promoInput, setPromoInput] = React.useState("");
  const [promoMsg, setPromoMsg] = React.useState<{ ok: boolean; text: string } | null>(null);

  React.useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const finalSubtotal = Math.max(0, subtotal - discount);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(promoInput);
    setPromoMsg({ ok: res.ok, text: res.message });
    if (res.ok) setPromoInput("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-[#141414]/45 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-background text-foreground shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-xs font-semibold tracking-[0.18em] uppercase">
            Your bag ({String(totalCount).padStart(2, "0")})
          </h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="p-1 text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="border-b border-border bg-muted/50 px-6 py-3">
          <p className="text-xs text-muted-foreground">
            {remaining === 0
              ? "Complimentary express shipping unlocked."
              : `Add ${formatINR(remaining)} more for free express shipping.`}
          </p>
          <div className="mt-2 h-[2px] w-full overflow-hidden bg-border">
            <div
              className="h-full bg-foreground transition-[width] duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <p className="text-sm font-medium">Your bag is empty</p>
              <p className="max-w-[28ch] text-xs text-muted-foreground">
                Pick any piece from the clothing rail or the collection grid to get started.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="mt-2 border border-foreground px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase hover:bg-foreground hover:text-background cursor-pointer"
              >
                Continue browsing
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={`${item.product.id}-${item.size}`} className="flex gap-4 py-5">
                  <Link
                    href={`/product/${item.product.id}`}
                    onClick={() => setIsCartOpen(false)}
                    className="size-20 shrink-0 overflow-hidden bg-muted/70"
                  >
                    {item.product.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="size-full object-contain p-1.5"
                      />
                    ) : null}
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.product.id}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-sm font-medium leading-snug hover:underline underline-offset-4"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Size {item.size} · {item.product.colourName}
                        </p>
                      </div>
                      <p className="font-mono text-sm font-medium">
                        {formatINR(item.product.price * item.quantity)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-border">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-7 text-center font-mono text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[11px] font-medium tracking-[0.1em] uppercase text-muted-foreground underline-offset-4 hover:text-foreground hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border bg-card p-6">
            {promo ? (
              <div className="mb-4 flex items-center justify-between border border-dashed border-[#D62839]/50 bg-background px-3 py-2 text-xs">
                <span>
                  Code <strong className="font-mono text-[#D62839]">{promo.code}</strong> ({promo.percent}% off)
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
              <form onSubmit={handlePromo} className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="promo"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Coupon (M4M10 / M4M20)"
                    aria-label="Coupon code"
                    className="h-9 flex-1 border border-border bg-background px-3 font-mono text-xs uppercase placeholder:normal-case placeholder:font-sans focus:border-foreground focus:outline-none"
                  />
                  <button
                    type="submit"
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
              </form>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 ? (
                <div className="flex items-center justify-between text-[#D62839]">
                  <span>Discount ({promo?.code})</span>
                  <span className="font-mono">-{formatINR(discount)}</span>
                </div>
              ) : null}
              <div className="flex items-center justify-between border-t border-border/70 pt-2 text-base font-semibold">
                <span>Estimated total</span>
                <span className="font-mono">{formatINR(finalSubtotal)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center border border-foreground bg-foreground px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-background transition-colors hover:bg-transparent hover:text-foreground"
            >
              Proceed to checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
