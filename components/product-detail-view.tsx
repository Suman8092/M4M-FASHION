"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { PRODUCTS, formatINR, type GarmentSize, type Product } from "@/lib/products";
import { useStore } from "@/components/store-provider";

export function ProductDetailView({ product }: { product: Product }) {
  const { addItem, getVariantStock } = useStore();
  const [size, setSize] = React.useState<GarmentSize>(
    product.sizes.includes("L") ? "L" : product.sizes[0],
  );
  const [added, setAdded] = React.useState(false);

  const gallery = React.useMemo(() => {
    const views: { label: string; src: string }[] = [];
    if (product.image) views.push({ label: "Front", src: product.image });
    if (product.backImage) views.push({ label: "Back", src: product.backImage });
    if (product.sideImage) views.push({ label: "Side", src: product.sideImage });
    return views;
  }, [product]);

  const [activeView, setActiveView] = React.useState(0);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const stock = getVariantStock(product.id, size);

  const handleAdd = () => {
    if (stock <= 0) return;
    addItem(product, size, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-16">
      <Link
        href="/#collection"
        className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Back to collection
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex flex-col gap-3">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/70">
            {gallery[activeView] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={gallery[activeView].src}
                alt={`${product.name} — ${gallery[activeView].label}`}
                className="size-full object-contain p-8"
              />
            ) : null}
          </div>

          {gallery.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {gallery.map((view, idx) => (
                <button
                  key={view.label}
                  type="button"
                  onClick={() => setActiveView(idx)}
                  aria-pressed={activeView === idx}
                  className={`flex flex-col items-center gap-2 border p-3 transition-colors cursor-pointer ${
                    activeView === idx
                      ? "border-foreground bg-card"
                      : "border-border bg-muted/40 hover:border-foreground/40"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={view.src} alt="" className="h-20 w-full object-contain" />
                  <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
                    {view.label}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.18em] uppercase text-muted-foreground">
              <span>{product.subcategory} · {product.colourName}</span>
              <span className="font-mono">{product.sku}-{size}</span>
            </div>

            <h1 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3 font-mono">
              <p className="text-2xl font-medium text-foreground">{formatINR(product.price)}</p>
              <p className="text-sm text-muted-foreground line-through">{formatINR(product.mrp)}</p>
              <span className="text-xs font-sans font-medium text-[#D62839]">
                Inclusive of GST ({product.taxRate}%)
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            {product.details && product.details.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {product.details.map((d) => (
                  <li key={d} className="border border-border px-3 py-1 text-[11px] tracking-wide text-muted-foreground">
                    {d}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  Select size
                </span>
                <span className={stock <= product.minStock ? "text-[#D62839] font-medium" : "text-muted-foreground"}>
                  {stock > 0 ? `${stock} in stock · Rack ${product.rack}` : "Out of stock"}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2" role="group" aria-label="Select size">
                {product.sizes.map((s) => {
                  const sQty = getVariantStock(product.id, s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      aria-pressed={size === s}
                      className={`h-11 border text-xs font-medium transition-colors cursor-pointer ${
                        size === s
                          ? "border-foreground bg-foreground text-background"
                          : sQty === 0
                            ? "border-border text-muted-foreground/40 line-through"
                            : "border-border bg-background text-foreground hover:border-foreground/40"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={stock === 0}
                onClick={handleAdd}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-foreground bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-background transition-colors hover:bg-transparent hover:text-foreground disabled:opacity-40 cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="size-4" />
                    Added to bag
                  </>
                ) : stock > 0 ? (
                  <>Add to bag — {formatINR(product.price)}</>
                ) : (
                  <>Out of stock</>
                )}
              </button>
            </div>

            <dl className="mt-8 divide-y divide-border border-y border-border text-xs">
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-[0.12em] text-muted-foreground">Fabric</dt>
                <dd className="text-right font-medium text-foreground">{product.fabric}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-[0.12em] text-muted-foreground">Fit &amp; Season</dt>
                <dd className="text-right font-medium text-foreground">{product.fit} · {product.season}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-[0.12em] text-muted-foreground">Barcode / HSN</dt>
                <dd className="text-right font-mono font-medium text-foreground">{product.barcode} · HSN {product.hsn}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-[0.12em] text-muted-foreground">Care</dt>
                <dd className="text-right font-medium text-foreground">{product.care}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <section className="mt-20 border-t border-border pt-12">
        <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">
          More from the rail
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/product/${item.id}`}
              className="group border-b border-border pb-4 transition-colors"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted/70">
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-medium sm:text-sm">
                <span className="truncate group-hover:underline underline-offset-4">{item.name}</span>
                <span className="font-mono">{formatINR(item.price)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
