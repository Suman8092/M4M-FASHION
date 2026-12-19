"use client";

import * as React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import {
  CATEGORY_LABELS,
  formatINR,
  type GarmentSize,
  type Product,
  type ProductCategory,
} from "@/lib/products";
import { useStore } from "@/components/store-provider";

type SortOption = "featured" | "price-asc" | "price-desc";

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem, getVariantStock } = useStore();
  const [selectedSize, setSelectedSize] = React.useState<GarmentSize>(
    product.sizes.includes("L") ? "L" : product.sizes[0],
  );
  const [hovered, setHovered] = React.useState(false);

  const displayImage = hovered && product.backImage ? product.backImage : product.image;
  const variantQty = getVariantStock(product.id, selectedSize);

  return (
    <article
      className="group flex flex-col justify-between border-b border-border/80 pb-4 sm:pb-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div>
        <div className="mb-2 flex items-center justify-between gap-1 text-[9px] font-medium tracking-[0.14em] uppercase text-muted-foreground sm:mb-2.5 sm:text-[10px] sm:tracking-[0.18em]">
          <span className="truncate">
            {String(index + 1).padStart(2, "0")} · {product.subcategory}
          </span>
          <span className="hidden font-mono sm:inline">{product.sku}</span>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="relative block aspect-[4/5] w-full overflow-hidden bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {displayImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={displayImage}
              alt={product.name}
              loading="lazy"
              className="size-full object-contain p-2.5 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-5"
            />
          ) : null}
          <span className="pointer-events-none absolute bottom-3 left-3 text-[10px] font-medium tracking-[0.16em] uppercase text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {hovered && product.backImage ? "Back view" : `Rack ${product.rack}`}
          </span>
        </Link>

        <div className="mt-3 flex items-baseline justify-between gap-2 sm:mt-4 sm:gap-4">
          <Link
            href={`/product/${product.id}`}
            className="line-clamp-1 text-[13px] font-medium tracking-tight text-foreground hover:underline underline-offset-4 sm:text-[15px]"
          >
            {product.name}
          </Link>
          <div className="flex shrink-0 items-baseline gap-1.5 font-mono">
            <span className="text-xs font-medium text-foreground sm:text-sm">
              {formatINR(product.price)}
            </span>
            <span className="hidden text-[11px] text-muted-foreground line-through sm:inline">
              {formatINR(product.mrp)}
            </span>
          </div>
        </div>

        <p className="mt-1 hidden line-clamp-2 text-[13px] leading-relaxed text-muted-foreground sm:block">
          {product.description}
        </p>
      </div>

      <div className="mt-3 flex flex-col gap-2 pt-1 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label={`Select size for ${product.name}`}>
          {product.sizes.map((size) => {
            const qty = getVariantStock(product.id, size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                aria-pressed={selectedSize === size}
                className={`h-6 min-w-6 px-1 text-[10px] font-medium transition-colors cursor-pointer sm:h-7 sm:min-w-7 sm:px-1.5 sm:text-[11px] ${
                  selectedSize === size
                    ? "bg-foreground text-background"
                    : qty === 0
                      ? "border border-border text-muted-foreground/40 line-through"
                      : "border border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={variantQty === 0}
          onClick={() => addItem(product, selectedSize, 1)}
          className="w-full shrink-0 border border-foreground bg-foreground px-3 py-1.5 text-[10px] font-medium tracking-[0.1em] uppercase text-background transition-colors hover:bg-transparent hover:text-foreground disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto sm:px-3.5 sm:text-[11px]"
        >
          {variantQty > 0 ? `Add · ${selectedSize}` : "Out"}
        </button>
      </div>
    </article>
  );
}

export function CollectionGrid() {
  const { products } = useStore();
  const [category, setCategory] = React.useState<ProductCategory>("all");
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState<SortOption>("featured");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.barcode.includes(q) ||
        p.colourName.toLowerCase().includes(q) ||
        (p.description?.toLowerCase().includes(q) ?? false)
      );
    });
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, category, query, sort]);

  return (
    <section id="collection" className="mx-auto w-full max-w-7xl border-t border-border/80 px-4 py-14 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D62839]">
            M4M · Wear the trend
          </p>
          <h2 className="mt-2 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            Every piece from the rail
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="collection-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, SKU or colour"
              aria-label="Search garments"
              className="h-9 w-52 border border-border bg-transparent pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none sm:w-60"
            />
          </div>

          <select
            id="collection-sort"
            name="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            aria-label="Sort garments"
            className="h-9 border border-border bg-background px-3 text-xs font-medium text-foreground focus:border-foreground focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 border-y border-border/80 py-3 sm:gap-6" role="tablist" aria-label="Garment categories">
        {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
            className={`relative py-1 text-xs font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer ${
              category === cat ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {CATEGORY_LABELS[cat]}
            {category === cat ? (
              <span aria-hidden="true" className="absolute inset-x-0 -bottom-[13px] h-px bg-foreground" />
            ) : null}
          </button>
        ))}
        <span className="ml-auto font-mono text-[11px] text-muted-foreground">
          {String(filtered.length).padStart(2, "0")} pieces
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 border border-dashed border-border p-12 text-center">
          <p className="text-sm font-medium text-foreground">No garments match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="mt-4 border border-foreground px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
