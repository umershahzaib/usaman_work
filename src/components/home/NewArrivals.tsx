import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function NewArrivals() {
  const arrivals = products.filter((product) => product.isNew).slice(0, 6);

  return (
    <section className="container-lux py-20 lg:py-28">
      <SectionHeading
        eyebrow="Just arrived"
        title="New to the house"
        description="Fresh from the bench — limited first runs of our latest designs."
        action={{ label: "Shop new arrivals", href: "/shop" }}
      />
      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-6">
        {arrivals.map((product) => (
          <div key={product.id} className="w-[70%] shrink-0 snap-start sm:w-[42%] lg:w-[calc(25%-18px)]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
