import { CollectionGrid } from "@/components/collection-grid";
import { DealsSection } from "@/components/deals-section";

export default function ShopPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-8 sm:pt-14">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D62839]">
          M4M Made For Men · Full Catalogue
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
          Shop menswear essentials
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Browse live stock from our Pupri flagship store — shirts, t-shirts, hoodies, knitwear, and festive ethnic wear.
        </p>
      </section>
      <DealsSection />
      <CollectionGrid />
    </main>
  );
}
