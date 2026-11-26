import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Secure demo checkout for AURELIA fine jewellery.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-lux py-12 lg:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="eyebrow">Almost yours</p>
        <h1 className="display mt-4 text-4xl text-ivory sm:text-5xl">Checkout</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          Complete your delivery details below. This is a demo storefront — no payment is
          taken and no order is fulfilled.
        </p>
      </header>
      <CheckoutForm />
    </div>
  );
}
