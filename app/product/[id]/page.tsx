import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductById } from "@/lib/products";
import { ProductDetailView } from "@/components/product-detail-view";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

async function ProductContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();
  return <ProductDetailView product={product} />;
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-14 text-sm text-muted-foreground">Loading piece...</div>}>
      <ProductContent params={params} />
    </Suspense>
  );
}
