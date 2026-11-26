import { products } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProducts() {
  const featured = products.filter((product) => product.isFeatured).slice(0, 8);

  return (
    <section className="border-y border-gold/10 bg-ink/40 py-20 lg:py-28">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Curated for you"
          title="The signature edit"
          description="Our most-loved pieces — chosen by the atelier for their balance of craft, wearability and quiet drama."
          action={{ label: "Shop all pieces", href: "/shop" }}
        />
        <div className="mt-12">
          <ProductGrid products={featured} priorityCount={4} />
        </div>
      </div>
    </section>
  );
}
