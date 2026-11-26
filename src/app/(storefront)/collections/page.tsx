import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore the six AURELIA collections — gold, diamond, silver, artificial, bridal and men's fine jewellery.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <div className="container-lux py-12 lg:py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">The house collections</p>
        <h1 className="display mt-4 text-4xl text-ivory sm:text-5xl lg:text-6xl">
          Six worlds, one atelier
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-stone">
          From everyday gold to museum-grade bridal work — each collection is shaped at the
          same Lahore bench, finished by hand and made to be lived in.
        </p>
      </header>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {categories.map((category, index) => {
          const count = products.filter((p) => p.category === category.slug).length;
          return (
            <Reveal key={category.slug} delay={index * 0.04}>
              <article className="group relative overflow-hidden border border-gold/15">
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="zoom-img object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[9px] uppercase tracking-[0.24em] text-gold">
                      {category.tagline} · {count} pieces
                    </p>
                    <h2 className="mt-2 font-serif text-3xl text-ivory">{category.name}</h2>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 bg-ink px-6 py-5">
                  <p className="max-w-md text-xs leading-relaxed text-stone">
                    {category.description}
                  </p>
                  <Link
                    href={`/collections/${category.slug}`}
                    aria-label={`Explore ${category.name}`}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-noir"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
