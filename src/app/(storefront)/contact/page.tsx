import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Client Care",
  description:
    "Contact the AURELIA atelier in Lahore, book a bridal appointment, or read answers to common questions about delivery, returns and jewellery care.",
  alternates: { canonical: "/contact" },
};

const FAQS = [
  {
    q: "How long does delivery take?",
    a: "Standard insured delivery arrives in 3–5 working days, and express in 1–2 working days. Orders over Rs. 25,000 receive complimentary standard delivery. All timelines are illustrative for this demo.",
  },
  {
    q: "Is cash on delivery available?",
    a: "Yes — Cash on Delivery is offered nationwide in this demo. No real payment is collected and no order is dispatched.",
  },
  {
    q: "What is your return policy?",
    a: "Unworn pieces in their original packaging may be returned within 14 days. This policy is shown for demonstration and is not a real commercial commitment.",
  },
  {
    q: "How do I find my ring size?",
    a: "Our ring sizes run from 14 to 20 (Pakistani/Indian sizing). Visit a boutique for a complimentary fitting, or contact client care and we will guide you through measuring at home.",
  },
  {
    q: "Are the pieces certified?",
    a: "Specifications on this site are demo values. No gemological certificate, hallmark or metal assay is claimed or supplied for any product shown.",
  },
  {
    q: "Can I book a bridal appointment?",
    a: "Yes. Private bridal consultations are available at our Lahore, Karachi and Islamabad salons. Use the form above and select “Bridal appointment” — this is a demo booking flow.",
  },
];

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-gold/15 bg-ink/40">
        <div className="container-lux py-14 lg:py-20">
          <p className="eyebrow">Client care</p>
          <h1 className="display mt-4 max-w-2xl text-4xl text-ivory sm:text-5xl lg:text-6xl">
            We are here for every detail.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-stone">
            Questions about a piece, a bridal appointment or caring for something you
            already own — the atelier is a message away.
          </p>
        </div>
      </section>

      <div className="container-lux grid gap-10 py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-20">
        <ContactForm />

        <div className="space-y-4">
          {[
            {
              icon: MapPin,
              title: "The Atelier",
              lines: ["Gulberg III, Lahore", "Punjab, Pakistan"],
            },
            {
              icon: Phone,
              title: "Call or WhatsApp",
              lines: ["+92 42 1234 5678", "Mon–Sat, 11:00–20:00 PKT"],
            },
            {
              icon: Mail,
              title: "Email",
              lines: ["care@aurelia.pk", "bridal@aurelia.pk"],
            },
            {
              icon: Clock,
              title: "Boutique hours",
              lines: ["Monday–Saturday: 11:00–20:00", "Sunday: by appointment"],
            },
          ].map((card) => (
            <div key={card.title} className="flex gap-4 border border-gold/15 bg-ink p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center border border-gold/25 text-gold">
                <card.icon className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory">
                  {card.title}
                </h2>
                {card.lines.map((line) => (
                  <p key={line} className="mt-1 text-sm text-stone">{line}</p>
                ))}
              </div>
            </div>
          ))}

          <div className="relative overflow-hidden border border-gold/15 bg-charcoal p-6">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(201,168,106,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,106,0.12) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            <div className="relative">
              <p className="eyebrow">Visit us</p>
              <p className="mt-2 font-serif text-2xl text-ivory">Lahore · Karachi · Islamabad</p>
              <p className="mt-2 text-xs leading-relaxed text-stone">
                Private appointments recommended for bridal and high-jewellery
                consultations. Demo location details.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section id="faqs" className="border-t border-gold/15 bg-ink/40 py-14 lg:py-20">
        <div className="container-lux max-w-4xl">
          <p className="eyebrow">Frequently asked</p>
          <h2 className="display mt-3 text-3xl text-ivory sm:text-4xl">Good to know</h2>
          <div className="mt-8 divide-y divide-gold/15 border-y border-gold/15">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm text-ivory marker:hidden">
                  {faq.q}
                  <span className="text-gold transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
