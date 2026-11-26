"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { cartSubtotal, useCart } from "@/store/cart";
import { FREE_DELIVERY_THRESHOLD, formatPKR } from "@/lib/utils";
import { useMounted } from "@/hooks/useMounted";

export function CartDrawer() {
  const { items, isOpen, close, updateQty, removeItem } = useCart();
  const mounted = useMounted();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const subtotal = cartSubtotal(items);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-noir/80 backdrop-blur-sm"
            onClick={close}
            aria-label="Close bag"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-gold/20 bg-ink shadow-2xl shadow-black"
          >
            <div className="flex items-center justify-between border-b border-gold/15 px-6 py-5">
              <div>
                <p className="eyebrow">Your selection</p>
                <h2 className="mt-1 font-serif text-2xl text-ivory">
                  Shopping Bag
                  <span className="ml-2 text-sm text-stone">
                    ({mounted ? items.reduce((n, i) => n + i.qty, 0) : 0})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                className="grid h-9 w-9 place-items-center text-stone transition-colors hover:text-gold"
                aria-label="Close bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length > 0 && (
              <div className="border-b border-gold/15 px-6 py-4">
                <p className="text-[11px] text-stone">
                  {remaining > 0 ? (
                    <>
                      Add <span className="text-gold">{formatPKR(remaining)}</span> for complimentary
                      delivery
                    </>
                  ) : (
                    <span className="text-gold">Complimentary delivery unlocked</span>
                  )}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden bg-gold/15">
                  <div
                    className="h-full bg-gradient-to-r from-gold-deep to-champagne transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-20 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/25 text-gold">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-ivory">Your bag is empty</h3>
                  <p className="mt-2 max-w-[240px] text-sm text-stone">
                    Discover pieces crafted to be treasured for generations.
                  </p>
                  <Link href="/shop" onClick={close} className="btn-gold mt-8">
                    Explore the collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-gold/10">
                  {items.map((item) => (
                    <li key={`${item.productId}-${item.size ?? ""}`} className="flex gap-4 py-5">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={close}
                        className="relative h-24 w-20 shrink-0 overflow-hidden border border-gold/15 bg-charcoal"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={close}
                              className="block truncate font-serif text-lg leading-tight text-ivory hover:text-gold"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-stone">
                              {item.category}
                              {item.size ? ` · Size ${item.size}` : ""}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId, item.size)}
                            className="grid h-7 w-7 shrink-0 place-items-center text-stone transition-colors hover:text-red-400"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-end justify-between pt-3">
                          <div className="flex items-center border border-gold/20">
                            <button
                              type="button"
                              onClick={() => updateQty(item.productId, item.size, item.qty - 1)}
                              className="grid h-8 w-8 place-items-center text-stone hover:text-gold"
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums text-ivory">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.productId, item.size, item.qty + 1)}
                              className="grid h-8 w-8 place-items-center text-stone hover:text-gold"
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-champagne">{formatPKR(item.price * item.qty)}</p>
                            {item.originalPrice && (
                              <p className="text-[10px] text-stone line-through">
                                {formatPKR(item.originalPrice * item.qty)}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gold/15 bg-noir/60 px-6 py-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-stone">Subtotal</span>
                  <span className="font-serif text-2xl text-ivory">{formatPKR(subtotal)}</span>
                </div>
                <p className="mt-1 text-[10px] text-stone">
                  Shipping &amp; promo code applied at checkout
                </p>
                <div className="mt-5 grid gap-2.5">
                  <Link href="/checkout" onClick={close} className="btn-gold w-full">
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/cart" onClick={close} className="btn-outline w-full">
                    View bag
                  </Link>
                </div>
                <p className="mt-4 text-center text-[9px] uppercase tracking-[0.2em] text-stone/70">
                  Demo store · no payment will be taken
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
