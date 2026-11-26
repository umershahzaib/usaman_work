"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import type { Product } from "@/types";
import { useWishlist } from "@/store/wishlist";
import { useCart } from "@/store/cart";
import { useMounted } from "@/hooks/useMounted";
import { Price } from "@/components/ui/Price";
import { Stars } from "@/components/ui/Stars";
import { categoryMap } from "@/data/categories";

export function WishlistView({ products }: { products: Product[] }) {
  const mounted = useMounted();
  const ids = useWishlist((s) => s.ids);
  const remove = useWishlist((s) => s.remove);
  const addItem = useCart((s) => s.addItem);

  if (!mounted) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton h-64 w-full" />
        ))}
      </div>
    );
  }

  const saved = ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));

  if (saved.length === 0) {
    return (
      <div className="flex flex-col items-center border border-dashed border-gold/20 px-6 py-20 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/25 text-gold">
          <Heart className="h-6 w-6" />
        </span>
        <h2 className="mt-6 font-serif text-3xl text-ivory">Your wishlist awaits</h2>
        <p className="mt-3 max-w-sm text-sm text-stone">
          Tap the heart on any piece to keep it here for later. Your selections are saved on
          this device.
        </p>
        <Link href="/shop" className="btn-gold mt-8">
          Explore the collection
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-6 text-[10px] uppercase tracking-[0.2em] text-stone">
        {saved.length} {saved.length === 1 ? "piece" : "pieces"} saved
      </p>
      <ul className="grid gap-5 sm:grid-cols-2">
        {saved.map((product) => (
          <li
            key={product.id}
            className="group flex gap-4 border border-gold/15 bg-charcoal/40 p-3 transition-colors hover:border-gold/40"
          >
            <Link
              href={`/product/${product.slug}`}
              className="relative h-36 w-28 shrink-0 overflow-hidden border border-gold/10 bg-charcoal"
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="112px"
                className="zoom-img object-cover"
              />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="text-[9px] uppercase tracking-[0.2em] text-stone">
                {categoryMap[product.category]?.name}
              </p>
              <Link
                href={`/product/${product.slug}`}
                className="mt-1 font-serif text-xl leading-tight text-ivory hover:text-champagne"
              >
                {product.name}
              </Link>
              <div className="mt-1.5">
                <Stars rating={product.rating} />
              </div>
              <div className="mt-2">
                <Price price={product.price} salePrice={product.salePrice} />
              </div>
              <div className="mt-auto flex items-center gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => addItem(product, 1, product.sizes?.[0])}
                  disabled={!product.inStock}
                  className="btn-gold flex-1 !px-4 !py-2.5"
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Add to bag
                </button>
                <button
                  type="button"
                  onClick={() => remove(product.id)}
                  className="grid h-9 w-9 place-items-center border border-gold/20 text-stone transition-colors hover:border-red-400/50 hover:text-red-400"
                  aria-label={`Remove ${product.name} from wishlist`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
