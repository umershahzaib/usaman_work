import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";

const SHOP_LINKS = [
  { label: "Gold", href: "/collections/gold" },
  { label: "Diamond", href: "/collections/diamond" },
  { label: "Silver", href: "/collections/silver" },
  { label: "Bridal", href: "/collections/bridal" },
  { label: "Men's", href: "/collections/mens" },
  { label: "Artificial", href: "/collections/artificial" },
];

const HOUSE_LINKS = [
  { label: "Our story", href: "/about" },
  { label: "All collections", href: "/collections" },
  { label: "The boutique", href: "/shop" },
  { label: "Contact", href: "/contact" },
];

const CARE_LINKS = [
  { label: "Shipping & delivery", href: "/contact#faqs" },
  { label: "Returns & exchanges", href: "/contact#faqs" },
  { label: "Jewellery care", href: "/contact#faqs" },
  { label: "Size guide", href: "/contact#faqs" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
];

const PAYMENTS = ["Cash on Delivery", "Bank Transfer", "Easypaisa", "JazzCash"];

export function Footer() {
  return (
    <footer className="relative border-t border-gold/15 bg-ink">
      <div className="container-lux py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label="AURELIA home">
              <Wordmark tagline />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-stone">
              A Pakistan-based house of fine jewellery. Heirloom craftsmanship, modern
              sensibility — pieces made to celebrate every story.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="AURELIA on Instagram"
                className="grid h-9 w-9 place-items-center border border-gold/25 text-stone transition-colors hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="AURELIA on Facebook"
                className="grid h-9 w-9 place-items-center border border-gold/25 text-stone transition-colors hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5H16.5V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.9V11H8.2v3h2.4v7h2.9Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-5">Shop</h3>
            <ul className="space-y-3">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5">The House</h3>
            <ul className="space-y-3">
              {HOUSE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="eyebrow mb-5 mt-8">Client Care</h3>
            <ul className="space-y-3">
              {CARE_LINKS.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5">Visit &amp; Contact</h3>
            <ul className="space-y-4 text-sm text-stone">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  The AURELIA Atelier
                  <br />
                  Gulberg III, Lahore, Pakistan
                </span>
              </li>
              <li>
                <a href="tel:+924212345678" className="flex gap-3 transition-colors hover:text-champagne">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  +92 42 1234 5678
                </a>
              </li>
              <li>
                <a
                  href="mailto:care@aurelia.pk"
                  className="flex gap-3 transition-colors hover:text-champagne"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  care@aurelia.pk
                </a>
              </li>
            </ul>
            <p className="mt-6 text-[11px] leading-relaxed text-stone/70">
              Boutique hours: Mon–Sat, 11:00–20:00 PKT.
              <br />
              Bridal consultations by appointment.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/10">
        <div className="container-lux flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[10px] uppercase tracking-[0.18em] text-stone/70">
            © {new Date().getFullYear()} AURELIA Fine Jewellery · Demo storefront
          </p>
          <div className="flex flex-wrap gap-2">
            {PAYMENTS.map((method) => (
              <span
                key={method}
                className="border border-gold/15 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-stone"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
        <div className="container-lux pb-6">
          <p className="max-w-3xl text-[10px] leading-relaxed text-stone/50">
            All products, prices, ratings and orders shown are sample data for demonstration
            purposes. No payment is charged and no order is fulfilled. Nothing on this site
            constitutes a gemological certificate or metal assay.
          </p>
        </div>
      </div>
    </footer>
  );
}
