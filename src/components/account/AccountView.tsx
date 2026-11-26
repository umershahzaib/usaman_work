"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  LogOut,
  Package,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import type { Order, OrderStatus } from "@/types";
import { useAuth } from "@/store/auth";
import { useWishlist } from "@/store/wishlist";
import { useMounted } from "@/hooks/useMounted";
import { loadOrders } from "@/lib/orders";
import { formatDate, formatPKR, initials } from "@/lib/utils";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: "border-amber-300/30 bg-amber-300/5 text-amber-200",
  confirmed: "border-gold/30 bg-gold/5 text-gold",
  shipped: "border-sky-300/30 bg-sky-300/5 text-sky-200",
  delivered: "border-emerald-300/30 bg-emerald-300/5 text-emerald-200",
};

export function AccountView() {
  const mounted = useMounted();
  const user = useAuth((s) => s.user);
  const signOut = useAuth((s) => s.signOut);
  const wishlistCount = useWishlist((s) => s.ids.length);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (mounted) setOrders(loadOrders());
  }, [mounted]);

  if (!mounted) {
    return <div className="skeleton h-96 w-full" />;
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg border border-gold/20 bg-ink px-6 py-14 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/25 text-gold">
          <UserRound className="h-6 w-6" />
        </span>
        <h2 className="mt-6 font-serif text-3xl text-ivory">Your account</h2>
        <p className="mt-3 text-sm leading-relaxed text-stone">
          Sign in to see your profile and demo order history, or create an account in
          seconds. No real credentials are required in demo mode.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/auth" className="btn-gold">Sign in</Link>
          <Link href="/auth" className="btn-outline">Create account</Link>
        </div>
      </div>
    );
  }

  const firstName = user.name.split(" ")[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
      <aside className="h-fit border border-gold/20 bg-ink p-6">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10 font-serif text-xl text-gold">
            {initials(user.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate font-serif text-xl text-ivory">{user.name}</p>
            <p className="truncate text-[11px] text-stone">{user.email}</p>
          </div>
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 border border-gold/25 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-gold">
          {user.demo ? "Demo account" : "Supabase account"}
        </span>

        <nav className="mt-6 space-y-1 border-t border-gold/15 pt-5">
          <Link href="/account" className="flex items-center gap-3 bg-gold/5 px-3 py-2.5 text-sm text-gold">
            <UserRound className="h-4 w-4" /> Profile &amp; orders
          </Link>
          <Link href="/wishlist" className="flex items-center gap-3 px-3 py-2.5 text-sm text-stone transition-colors hover:text-ivory">
            <Heart className="h-4 w-4" /> Wishlist
            <span className="ml-auto text-[10px]">{wishlistCount}</span>
          </Link>
          <Link href="/cart" className="flex items-center gap-3 px-3 py-2.5 text-sm text-stone transition-colors hover:text-ivory">
            <ShoppingBag className="h-4 w-4" /> Shopping bag
          </Link>
        </nav>

        <button
          type="button"
          onClick={signOut}
          className="mt-5 inline-flex w-full items-center gap-3 border-t border-gold/15 px-3 pt-5 text-left text-sm text-stone transition-colors hover:text-red-300"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </aside>

      <div>
        <div className="border border-gold/20 bg-gradient-to-br from-charcoal to-ink p-6 sm:p-8">
          <p className="eyebrow">Private client</p>
          <h2 className="mt-2 font-serif text-3xl text-ivory">Welcome, {firstName}.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
            Thank you for being part of the house. Your saved pieces and demo orders are
            kept on this device for this preview.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-gold">
              Continue shopping <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/wishlist" className="btn-outline">
              <Heart className="h-3.5 w-3.5" /> View wishlist
            </Link>
          </div>
        </div>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-2xl text-ivory">Order history</h3>
            <span className="text-[10px] uppercase tracking-[0.18em] text-stone">
              {orders.length} {orders.length === 1 ? "order" : "orders"}
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="border border-dashed border-gold/20 px-6 py-12 text-center">
              <Package className="mx-auto h-6 w-6 text-gold" />
              <p className="mt-4 font-serif text-xl text-ivory">No orders yet</p>
              <p className="mt-2 text-sm text-stone">
                Completed demo checkouts will appear here.
              </p>
              <Link href="/shop" className="btn-outline mt-6">Browse the boutique</Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {orders.map((order) => (
                <li key={order.id} className="border border-gold/15 bg-ink p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-serif text-lg text-ivory">{order.id}</p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-stone">
                        {formatDate(order.createdAt)} · {order.items.length} pieces
                      </p>
                    </div>
                    <span
                      className={cn(
                        "border px-2.5 py-1 text-[9px] uppercase tracking-[0.16em]",
                        STATUS_STYLES[order.status],
                      )}
                    >
                      {order.status}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm text-stone">
                    {order.items.map((item) => (
                      <li key={`${order.id}-${item.productId}-${item.size ?? ""}`} className="flex justify-between gap-4">
                        <span className="truncate">
                          {item.name} × {item.qty}
                        </span>
                        <span className="shrink-0 text-ivory/80">
                          {formatPKR(item.price * item.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between border-t border-gold/10 pt-3">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-stone">
                      {order.paymentMethod.replace("-", " ")}
                    </span>
                    <span className="font-serif text-xl text-champagne">
                      {formatPKR(order.total)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
