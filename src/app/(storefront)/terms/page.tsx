import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the AURELIA demo storefront.",
  alternates: { canonical: "/terms" },
};

const SECTIONS = [
  {
    title: "1. Demonstration only",
    body: "AURELIA is a portfolio demonstration of an e-commerce storefront. No real products are sold, no orders are fulfilled, and no payments, deliveries or returns take place. Nothing on this site forms a binding offer or contract.",
  },
  {
    title: "2. Product information",
    body: "All products, prices in PKR, materials, weights, ratings, reviews and specifications are sample data. No purity, hallmark, gemological certificate or metal assay is claimed. Images are original SVG artwork, not photographs of real inventory.",
  },
  {
    title: "3. Accounts & orders",
    body: "Demo accounts and orders are stored in your browser's local storage. They grant no rights, do not reserve stock and may be cleared by you at any time. Order identifiers are illustrative.",
  },
  {
    title: "4. Pricing & promotions",
    body: "Prices and the AURELIA10 demo promo code are fictional. Delivery charges, free-delivery thresholds and return windows are shown for interface demonstration only.",
  },
  {
    title: "5. Acceptable use",
    body: "You agree not to attempt to breach the demo's security, disrupt its availability, or misrepresent it as a live commercial store. The admin area is protected but grants no real privileges.",
  },
  {
    title: "6. Intellectual property",
    body: "The AURELIA name, copy, layout and artwork are presented as a design demonstration. Third-party trademarks, if referenced, belong to their respective owners.",
  },
  {
    title: "7. Limitation of liability",
    body: "The demo is provided “as is”, without warranties of any kind. To the extent permitted by law, no liability is accepted for any loss arising from use of this demonstration site.",
  },
  {
    title: "8. Governing law",
    body: "These illustrative terms are presented under the laws of Pakistan. This clause exists for realism only and does not create an enforceable commercial relationship.",
  },
];

export default function TermsPage() {
  return (
    <div className="container-lux max-w-3xl py-14 lg:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="display mt-3 text-4xl text-ivory sm:text-5xl">Terms of service</h1>
      <p className="mt-4 text-sm text-stone">Last updated: November 2026 · Demo document</p>

      <div className="mt-10 space-y-8">
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="font-serif text-2xl text-ivory">{section.title}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone text-pretty">{section.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-12 border-t border-gold/15 pt-6">
        <Link href="/" className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold hover:text-champagne">
          ← Back to the boutique
        </Link>
      </div>
    </div>
  );
}
