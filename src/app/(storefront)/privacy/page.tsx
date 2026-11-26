import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the AURELIA demo storefront handles information.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    title: "1. About this policy",
    body: "This is a demonstration storefront. This policy explains what the demo does with information you enter, so you can explore it safely. It is not legal advice and does not describe a real commercial service.",
  },
  {
    title: "2. Information you enter",
    body: "Checkout, contact, newsletter and account forms are processed in your browser only. We do not transmit, sell or store this information on a server. Demo orders and your cart/wishlist are saved in your browser's local storage and can be cleared at any time from your browser settings.",
  },
  {
    title: "3. Authentication",
    body: "In demo mode, sign-in details are held locally in your browser. If Supabase environment variables are configured, authentication is handled by Supabase Auth under its own terms and privacy policy; this demo does not operate a separate user database.",
  },
  {
    title: "4. Cookies",
    body: "The admin area uses a single HTTP-only session cookie to protect the dashboard. No advertising, analytics or third-party tracking cookies are used anywhere on this site.",
  },
  {
    title: "5. Payments",
    body: "No payment details are collected. Payment options shown at checkout (COD, bank transfer, Easypaisa, JazzCash, card) are illustrative only and no transaction is initiated.",
  },
  {
    title: "6. Third-party services",
    body: "If configured, the site may load fonts from Google Fonts and use Supabase for authentication. Otherwise all assets are served locally and no third-party requests are required.",
  },
  {
    title: "7. Your choices",
    body: "Because demo data lives in your browser, you can remove it by clearing site data for this domain. Doing so resets your cart, wishlist, demo account and local orders.",
  },
  {
    title: "8. Contact",
    body: "Questions about this demo? Write to care@aurelia.pk. The address is illustrative and no real inbox is monitored.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="container-lux max-w-3xl py-14 lg:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="display mt-3 text-4xl text-ivory sm:text-5xl">Privacy policy</h1>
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
