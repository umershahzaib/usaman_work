import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review your AURELIA selection before checkout.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="container-lux py-12 lg:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="eyebrow">Your selection</p>
        <h1 className="display mt-4 text-4xl text-ivory sm:text-5xl">Shopping bag</h1>
        <p className="mt-4 text-sm text-stone">
          Review your pieces, adjust quantities and continue to checkout.
        </p>
      </header>
      <CartView />
    </div>
  );
}
