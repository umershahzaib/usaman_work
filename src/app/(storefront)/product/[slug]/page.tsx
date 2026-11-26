import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductDetailPanel } from "@/components/products/ProductDetailPanel";
import { ProductGrid } from "@/components/products/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categoryMap } from "@/data/categories";
import { effectivePrice } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Piece not found" };

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} | AURELIA`,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const related = [
    ...products.filter((p) => p.category === product.category && p.id !== product.id),
    ...products.filter((p) => p.category !== product.category && p.isFeatured),
  ].slice(0, 4);

  const price = effectivePrice(product.price, product.salePrice);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    sku: product.id.toUpperCase(),
    brand: { "@type": "Brand", name: "AURELIA" },
    material: product.material,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="container-lux py-10 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ProductGallery
          images={product.images}
          name={product.name}
          badge={product.isNew ? "New arrival" : null}
        />
        <ProductDetailPanel product={product} />
      </div>

      <section className="mt-20 border-t border-gold/15 pt-14">
        <SectionHeading
          eyebrow="Complete the look"
          title="You may also love"
          action={{ label: `All ${categoryMap[product.category]?.name ?? "pieces"}`, href: `/collections/${product.category}` }}
        />
        <div className="mt-10">
          <ProductGrid products={related} />
        </div>
      </section>
    </div>
  );
}
