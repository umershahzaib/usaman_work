import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function CategoryGrid() {
  return (
    <section className="container-lux py-20 lg:py-28">
      <SectionHeading
        eyebrow="The collections"
        title="A piece for every chapter"
        description="Six worlds of craftsmanship — from everyday gold to museum-grade bridal artistry."
        action={{ label: "All collections", href: "/collections" }}
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const count = products.filter((p) => p.category === category.slug).length;
          return (
            <Reveal key={category.slug} delay={index * 0.05}>
              <Link
                href={`/collections/${category.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden border border-gold/12 bg-charcoal sm:aspect-[5/6]"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="zoom-img object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-noir via-noir/25 to-transparent" />
                <span className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                  <span className="text-[9px] uppercase tracking-[0.28em] text-ivory/70">
                    0{index + 1}
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-ivory/30 text-ivory opacity-0 transition-all duration-500 group-hover:border-gold group-hover:text-gold group-hover:opacity-100">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="block text-[9px] uppercase tracking-[0.24em] text-gold">
                    {category.tagline}
                  </span>
                  <span className="mt-1.5 block font-serif text-2xl leading-tight text-ivory sm:text-[1.7rem]">
                    {category.name}
                  </span>
                  <span className="mt-2 block text-[10px] uppercase tracking-[0.18em] text-stone">
                    {count} pieces
                  </span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
