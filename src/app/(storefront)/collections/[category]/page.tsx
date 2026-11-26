import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { categories, getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Collection not found" };
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/collections/${category.slug}` },
    openGraph: { title: `${category.name} | AURELIA`, images: [category.image] },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const collection = products.filter((product) => product.category === category.slug);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-gold/15">
        <div className="absolute inset-0">
          <Image
            src={category.image}
            alt={category.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/85 to-noir/30" />
        </div>
        <div className="container-lux relative py-16 lg:py-24">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-stone">
            <Link href="/" className="hover:text-gold">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/collections" className="hover:text-gold">Collections</Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold">{category.name}</span>
          </nav>
          <p className="eyebrow mt-8">{category.tagline}</p>
          <h1 className="display mt-4 max-w-2xl text-4xl text-ivory sm:text-5xl lg:text-6xl">
            {category.name}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-sand/75">
            {category.description}
          </p>
          <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-stone">
            {collection.length} pieces in this collection
          </p>
        </div>
      </section>

      <div className="container-lux py-12 lg:py-16">
        <div className="mb-10 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[9px] uppercase tracking-[0.2em] text-stone">Explore</span>
          {category.subcategories.map((sub) => (
            <Link
              key={sub.slug}
              href={`/shop?category=${category.slug}&type=${sub.slug}`}
              className="border border-gold/20 px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] text-sand/80 transition-colors hover:border-gold hover:text-gold"
            >
              {sub.name}
            </Link>
          ))}
          <Link
            href={`/shop?category=${category.slug}`}
            className="ml-auto inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold hover:text-champagne"
          >
            Filter &amp; sort <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ProductGrid products={collection} priorityCount={4} />
      </div>
    </div>
  );
}
