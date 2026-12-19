"use client";

import * as React from "react";
import Link from "next/link";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";
import { formatINR, type GarmentSize } from "@/lib/products";
import { useStore } from "@/components/store-provider";

function RailDetailPurchase({ item, close }: { item: RailGarment; close: () => void }) {
  const { products, addItem, getVariantStock } = useStore();
  const product = products.find((p) => p.id === item.id);
  const availableSizes = product?.sizes ?? (["S", "M", "L", "XL"] as GarmentSize[]);
  const [size, setSize] = React.useState<GarmentSize>(availableSizes.includes("L") ? "L" : availableSizes[0]);

  if (!product) return null;
  const stock = getVariantStock(product.id, size);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-center gap-3 md:justify-start">
        <span className="font-mono text-lg font-semibold text-foreground">
          {formatINR(product.price)}
        </span>
        <span className="font-mono text-xs text-muted-foreground line-through">
          {formatINR(product.mrp)}
        </span>
        <span className={`font-mono text-[11px] ${stock <= product.minStock ? "text-[#D62839]" : "text-muted-foreground"}`}>
          {stock > 0 ? `${stock} in stock · Rack ${product.rack}` : "Out of stock"}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-start" role="group" aria-label="Select size">
        {availableSizes.map((s) => {
          const sQty = getVariantStock(product.id, s);
          return (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-pressed={size === s}
              className={`h-8 min-w-9 border px-2.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                size === s
                  ? "border-foreground bg-foreground text-background"
                  : sQty === 0
                    ? "border-border text-muted-foreground/40 line-through"
                    : "border-border bg-background text-foreground hover:bg-accent"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 md:justify-start">
        <button
          type="button"
          disabled={stock === 0}
          onClick={() => {
            addItem(product, size, 1);
            close();
          }}
          className="border border-foreground bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-background transition-colors hover:bg-transparent hover:text-foreground disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {stock > 0 ? `Add to bag · ${formatINR(product.price)}` : "Out of stock"}
        </button>
        <Link
          href={`/product/${product.id}`}
          onClick={close}
          className="border border-border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Full details
        </Link>
      </div>
    </div>
  );
}

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  const { products } = useStore();
  const scrollToCollection = () => {
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="rail" data-rail-demo className="flex min-h-[calc(100svh-3.5rem)] w-full items-center justify-center bg-background text-foreground">
      <ClothingRailHero
        items={products.slice(0, 10)}
        hanger="none"
        eyebrow="M4M Made For Men · Pupri, Bihar · Wear the trend"
        heading="Ten menswear essentials, right on the rail."
        caption="Brush along the rail, slide a hanger, lift a piece to inspect the back or add to bag."
        autoplay={autoplay}
        renderDetailAction={(item, close) => <RailDetailPurchase item={item} close={close} />}
        action={
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToCollection}
              className="border border-foreground bg-foreground px-6 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-background transition-colors hover:bg-transparent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
            >
              Shop the edit
            </button>
            <Link
              href="/contact"
              className="border border-border bg-card px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-foreground transition-colors hover:border-foreground"
            >
              Visit Pupri Store
            </Link>
          </div>
        }
      />
    </div>
  );
}
