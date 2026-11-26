"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, DeliveryOption, Product } from "@/types";
import { DELIVERY_CHARGES, FREE_DELIVERY_THRESHOLD, effectivePrice } from "@/lib/utils";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (product: Product, qty?: number, size?: string) => void;
  removeItem: (productId: string, size?: string) => void;
  updateQty: (productId: string, size: string | undefined, qty: number) => void;
  clear: () => void;
}

const keyOf = (productId: string, size?: string) => `${productId}::${size ?? ""}`;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      addItem: (product, qty = 1, size) =>
        set((s) => {
          const k = keyOf(product.id, size);
          const existing = s.items.find((i) => keyOf(i.productId, i.size) === k);
          if (existing) {
            return {
              items: s.items.map((i) =>
                keyOf(i.productId, i.size) === k
                  ? { ...i, qty: Math.min(i.qty + qty, 99) }
                  : i,
              ),
              isOpen: true,
            };
          }
          const item: CartItem = {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: effectivePrice(product.price, product.salePrice),
            originalPrice: product.salePrice ? product.price : undefined,
            image: product.images[0],
            category: product.category,
            subcategory: product.subcategory,
            size,
            qty,
          };
          return { items: [...s.items, item], isOpen: true };
        }),
      removeItem: (productId, size) =>
        set((s) => ({
          items: s.items.filter(
            (i) => keyOf(i.productId, i.size) !== keyOf(productId, size),
          ),
        })),
      updateQty: (productId, size, qty) =>
        set((s) => ({
          items:
            qty <= 0
              ? s.items.filter(
                  (i) => keyOf(i.productId, i.size) !== keyOf(productId, size),
                )
              : s.items.map((i) =>
                  keyOf(i.productId, i.size) === keyOf(productId, size)
                    ? { ...i, qty: Math.min(qty, 99) }
                    : i,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "aurelia-cart", partialize: (s) => ({ items: s.items }) },
  ),
);

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.qty, 0);
}

export function deliveryChargeFor(items: CartItem[], option: DeliveryOption): number {
  const subtotal = cartSubtotal(items);
  if (option === "standard" && subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
  return DELIVERY_CHARGES[option];
}

export function promoDiscount(subtotal: number, code: string): number {
  return code.trim().toUpperCase() === "AURELIA10" ? Math.round(subtotal * 0.1) : 0;
}
