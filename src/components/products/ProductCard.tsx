"use client";

import Link from "next/link";
import Image from "next/image";
import { Eye, Heart } from "lucide-react";
import type { Product } from "@/types";
import { useWishlist } from "@/store/wishlist";
import { useUi } from "@/store/ui";
import { useMounted } from "@/hooks/useMounted";
import { Price } from "@/components/ui/Price";
import { Stars } from "@/components/ui/Stars";
import { categoryMap } from "@/data/categories";
import { cn, discountPercent } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const mounted = useMounted();
  const wishlisted = useWishlist((s) => s.ids.includes(product.id));
  const toggleWishlist = useWishlist((s) => s.toggle);
  const setQuickView = useUi((s) => s.setQuickView);

  const discount = discountPercent(product.price, product.salePrice);
  const soldOut = !product.inStock || product.stock <= 0;
  const active = mounted && wishlisted;

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden border border-gold/12 bg-charcoal">
        <Link
          href={`/product/${product.slug}`}
          className="absolute inset-0 z-10"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="zoom-img object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-noir/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
        </Link>

        {/* badges */}
        <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-col items-start gap-1.5">
          {soldOut ? (
            <span className="bg-noir/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-stone">
              Sold out
            </span>
          ) : (
            <>
              {product.isNew && (
                <span className="bg-ivory px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-noir">
                  New
                </span>
              )}
              {discount && (
                <span className="bg-wine px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory">
                  −{discount}%
                </span>
              )}
            </>
          )}
        </div>

        {/* wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={active}
          className={cn(
            "absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border backdrop-blur transition-all duration-300",
            active
              ? "border-gold bg-gold text-noir"
              : "border-ivory/25 bg-noir/40 text-ivory hover:border-gold hover:text-gold",
          )}
        >
          <Heart className={cn("h-4 w-4", active && "fill-current")} />
        </button>

        {/* quick view */}
        <button
          type="button"
          onClick={() => setQuickView(product)}
          className="absolute inset-x-3 bottom-3 z-20 hidden translate-y-3 items-center justify-center gap-2 border border-ivory/25 bg-noir/70 py-2.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-ivory opacity-0 backdrop-blur transition-all duration-300 hover:border-gold hover:text-gold group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
        >
          <Eye className="h-3.5 w-3.5" /> Quick view
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[9px] uppercase tracking-[0.24em] text-stone">
          {categoryMap[product.category]?.name.replace(" Jewellery", "")}
          <span className="text-gold/60"> · </span>
          {product.material}
        </p>
        <h3 className="mt-1.5 font-serif text-lg leading-snug text-ivory">
          <Link href={`/product/${product.slug}`} className="transition-colors hover:text-champagne">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2">
          <Stars rating={product.rating} reviewCount={product.reviewCount} />
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <Price price={product.price} salePrice={product.salePrice} />
          <button
            type="button"
            onClick={() => setQuickView(product)}
            className="text-[9px] font-medium uppercase tracking-[0.18em] text-stone transition-colors hover:text-gold sm:hidden"
          >
            Quick view
          </button>
        </div>
      </div>
    </article>
  );
}
