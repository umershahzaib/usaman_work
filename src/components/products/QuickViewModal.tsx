"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, ShieldCheck, Truck, X } from "lucide-react";
import { useUi } from "@/store/ui";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useMounted } from "@/hooks/useMounted";
import { Price } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Stars } from "@/components/ui/Stars";
import { categoryMap } from "@/data/categories";
import { cn, discountPercent } from "@/lib/utils";

export function QuickViewModal() {
  const product = useUi((s) => s.quickView);
  const setQuickView = useUi((s) => s.setQuickView);
  const addItem = useCart((s) => s.addItem);
  const mounted = useMounted();
  const wishlisted = useWishlist((s) => (product ? s.ids.includes(product.id) : false));
  const toggleWishlist = useWishlist((s) => s.toggle);

  const [size, setSize] = useState<string | undefined>();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSize(product?.sizes?.[0]);
    setQty(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setQuickView(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [product, setQuickView]);

  const discount = product ? discountPercent(product.price, product.salePrice) : null;
  const active = mounted && wishlisted;

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${product.name}`}
        >
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-noir/85 backdrop-blur-sm"
            onClick={() => setQuickView(null)}
            aria-label="Close quick view"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-gold/25 bg-ink shadow-2xl shadow-black md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setQuickView(null)}
              className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-noir/70 text-ivory backdrop-blur transition-colors hover:text-gold"
              aria-label="Close quick view"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-square bg-charcoal md:aspect-auto md:h-full md:min-h-[520px]">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover"
              />
              {discount && (
                <span className="absolute left-4 top-4 bg-wine px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory">
                  −{discount}%
                </span>
              )}
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <p className="eyebrow">
                {categoryMap[product.category]?.name.replace(" Jewellery", "")}
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight text-ivory">{product.name}</h2>
              <div className="mt-3">
                <Stars rating={product.rating} reviewCount={product.reviewCount} />
              </div>
              <div className="mt-4">
                <Price price={product.price} salePrice={product.salePrice} size="lg" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-stone line-clamp-4">
                {product.description}
              </p>

              <div className="mt-5 space-y-2 border-y border-gold/15 py-4 text-[11px] text-stone">
                <p>
                  <span className="text-ivory/70">Material:</span> {product.material}
                </p>
                {product.weight && (
                  <p>
                    <span className="text-ivory/70">Weight:</span> {product.weight}
                  </p>
                )}
                <p>
                  <span className="text-ivory/70">Availability:</span>{" "}
                  {product.inStock ? (
                    <span className="text-gold">In stock — ready to ship</span>
                  ) : (
                    "Currently unavailable"
                  )}
                </p>
              </div>

              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-5">
                  <p className="label-lux">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSize(option)}
                        aria-pressed={size === option}
                        className={cn(
                          "min-w-10 border px-3 py-2 text-xs transition-colors",
                          size === option
                            ? "border-gold bg-gold/10 text-gold"
                            : "border-gold/20 text-stone hover:border-gold/50 hover:text-ivory",
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <QuantityStepper value={qty} onChange={setQty} max={Math.min(10, product.stock || 1)} />
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => {
                    addItem(product, qty, size);
                    setQuickView(null);
                  }}
                  className="btn-gold flex-1"
                >
                  Add to bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={active}
                  aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
                  className={cn(
                    "grid h-11 w-11 place-items-center border transition-colors",
                    active
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-gold/25 text-stone hover:border-gold hover:text-gold",
                  )}
                >
                  <Heart className={cn("h-4 w-4", active && "fill-current")} />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-stone">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-gold" /> Insured delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" /> 14-day returns
                </span>
              </div>

              <Link
                href={`/product/${product.slug}`}
                onClick={() => setQuickView(null)}
                className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold hover:text-champagne"
              >
                View full details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
