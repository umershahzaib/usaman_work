"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShoppingBag, Trash2, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { cartSubtotal, useCart } from "@/store/cart";
import { useMounted } from "@/hooks/useMounted";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { FREE_DELIVERY_THRESHOLD, formatPKR } from "@/lib/utils";

export function CartView() {
  const mounted = useMounted();
  const items = useCart((s) => s.items);
  const updateQty = useCart((s) => s.updateQty);
  const removeItem = useCart((s) => s.removeItem);

  if (!mounted) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-32 w-full" />
          ))}
        </div>
        <div className="skeleton h-72 w-full" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center border border-dashed border-gold/20 px-6 py-20 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/25 text-gold">
          <ShoppingBag className="h-6 w-6" />
        </span>
        <h2 className="mt-6 font-serif text-3xl text-ivory">Your bag is empty</h2>
        <p className="mt-3 max-w-sm text-sm text-stone">
          Nothing selected yet. Explore the boutique to find a piece that speaks to you.
        </p>
        <Link href="/shop" className="btn-gold mt-8">
          Explore the collection
        </Link>
      </div>
    );
  }

  const subtotal = cartSubtotal(items);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
      <div>
        <div className="hidden grid-cols-[1fr_auto_auto_auto] gap-6 border-b border-gold/15 pb-3 text-[9px] uppercase tracking-[0.2em] text-stone sm:grid">
          <span>Piece</span>
          <span className="text-center">Quantity</span>
          <span className="text-right">Total</span>
          <span className="sr-only">Remove</span>
        </div>

        <ul className="divide-y divide-gold/10">
          {items.map((item) => (
            <li
              key={`${item.productId}-${item.size ?? ""}`}
              className="grid grid-cols-[80px_1fr] gap-4 py-5 sm:grid-cols-[100px_1fr_auto_auto_auto] sm:items-center sm:gap-6"
            >
              <Link
                href={`/product/${item.slug}`}
                className="relative h-28 w-20 overflow-hidden border border-gold/15 bg-charcoal sm:h-32 sm:w-[100px]"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="100px"
                  className="object-cover"
                />
              </Link>

              <div className="min-w-0">
                <Link
                  href={`/product/${item.slug}`}
                  className="font-serif text-xl text-ivory transition-colors hover:text-champagne"
                >
                  {item.name}
                </Link>
                <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-stone">
                  {item.category}
                  {item.size ? ` · Size ${item.size}` : ""}
                </p>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <span className="text-champagne">{formatPKR(item.price)}</span>
                  {item.originalPrice && (
                    <span className="text-[11px] text-stone line-through">
                      {formatPKR(item.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-center gap-4 sm:hidden">
                  <QuantityStepper
                    value={item.qty}
                    onChange={(qty) => updateQty(item.productId, item.size, qty)}
                    className="scale-90 origin-left"
                  />
                  <span className="text-sm text-ivory">{formatPKR(item.price * item.qty)}</span>
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId, item.size)}
                    className="ml-auto text-stone hover:text-red-400"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="hidden sm:block">
                <QuantityStepper
                  value={item.qty}
                  onChange={(qty) => updateQty(item.productId, item.size, qty)}
                />
              </div>
              <div className="hidden text-right text-sm text-ivory sm:block">
                {formatPKR(item.price * item.qty)}
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.productId, item.size)}
                className="hidden h-9 w-9 place-items-center text-stone transition-colors hover:text-red-400 sm:grid"
                aria-label={`Remove ${item.name}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gold/15 pt-6">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold hover:text-champagne"
          >
            ← Continue shopping
          </Link>
          <div className="flex items-center gap-5 text-[10px] uppercase tracking-[0.14em] text-stone">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-gold" /> Insured delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" /> 14-day returns
            </span>
          </div>
        </div>
      </div>

      <aside className="h-fit border border-gold/20 bg-ink p-6 lg:sticky lg:top-28">
        <h2 className="font-serif text-2xl text-ivory">Order summary</h2>

        <div className="mt-5 border border-gold/15 p-4">
          <p className="text-[11px] text-stone">
            {remaining > 0 ? (
              <>
                You are <span className="text-gold">{formatPKR(remaining)}</span> away from
                complimentary delivery
              </>
            ) : (
              <span className="inline-flex items-center gap-2 text-gold">
                <Sparkles className="h-3.5 w-3.5" /> Complimentary delivery unlocked
              </span>
            )}
          </p>
          <div className="mt-2.5 h-1 w-full overflow-hidden bg-gold/15">
            <div
              className="h-full bg-gradient-to-r from-gold-deep to-champagne transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-stone">Subtotal</dt>
            <dd className="text-ivory">{formatPKR(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone">Delivery</dt>
            <dd className="text-ivory">Calculated at checkout</dd>
          </div>
          <div className="flex justify-between border-t border-gold/15 pt-3">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-stone">Estimated total</dt>
            <dd className="font-serif text-2xl text-champagne">{formatPKR(subtotal)}</dd>
          </div>
        </dl>

        <Link href="/checkout" className="btn-gold mt-6 w-full">
          Proceed to checkout <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <p className="mt-3 text-center text-[9px] uppercase tracking-[0.18em] text-stone/70">
          Promo code applied at checkout
        </p>

        <ul className="mt-6 space-y-2 border-t border-gold/15 pt-5 text-[11px] text-stone">
          <li className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" /> Secure demo checkout
          </li>
          <li className="flex items-center gap-2">
            <Truck className="h-3.5 w-3.5 text-gold" /> COD available nationwide
          </li>
        </ul>
      </aside>
    </div>
  );
}
