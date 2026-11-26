import type { Metadata } from "next";
import { products } from "@/data/products";
import { ShopClient } from "@/components/products/ShopClient";

export const metadata: Metadata = {
  title: "Shop Fine Jewellery",
  description:
    "Browse AURELIA gold, diamond, silver, bridal, artificial and men's jewellery. Filter by collection, price and availability. Demo catalogue with PKR pricing.",
  alternates: { canonical: "/shop" },
};

interface ShopPageProps {
  searchParams: Promise<{ q?: string; category?: string; type?: string }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { q, category, type } = await searchParams;

  return (
    <div className="container-lux py-12 lg:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="eyebrow">The boutique</p>
        <h1 className="display mt-4 text-4xl text-ivory sm:text-5xl">Shop all pieces</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          {products.length} hand-finished designs across six collections. Every price is
          shown in PKR with demo specifications clearly labelled.
        </p>
      </header>
      <ShopClient
        products={products}
        initialQuery={q ?? ""}
        initialCategory={category ?? "all"}
        initialType={type ?? "all"}
      />
    </div>
  );
}
