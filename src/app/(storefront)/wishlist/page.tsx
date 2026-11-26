import type { Metadata } from "next";
import { products } from "@/data/products";
import { WishlistView } from "@/components/products/WishlistView";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved AURELIA pieces, kept on this device.",
  robots: { index: false, follow: true },
};

export default function WishlistPage() {
  return (
    <div className="container-lux py-12 lg:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="eyebrow">Saved for later</p>
        <h1 className="display mt-4 text-4xl text-ivory sm:text-5xl">Your wishlist</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          Pieces you have hearted across the boutique. Saved locally on this device.
        </p>
      </header>
      <WishlistView products={products} />
    </div>
  );
}
