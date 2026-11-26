import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gem, Hammer, HeartHandshake, Leaf } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "AURELIA is a Pakistan-based house of fine jewellery, founded in Lahore in 1998. Discover our craft, values and atelier.",
  alternates: { canonical: "/about" },
};

const TIMELINE = [
  { year: "1998", title: "A single bench", body: "The house begins as a family goldsmith's workshop in Lahore, taking private commissions." },
  { year: "2006", title: "The first salon", body: "AURELIA opens its Gulberg salon, bringing bridal and high jewellery under one roof." },
  { year: "2014", title: "Karachi & Islamabad", body: "Two more salons open, each with an in-house atelier and bridal consultation suite." },
  { year: "2026", title: "The digital house", body: "The full collection arrives online with insured nationwide delivery and lifetime care." },
];

const VALUES = [
  { icon: Hammer, title: "Made by hand", body: "Settings, polishing and finishing are completed at our own bench — never outsourced." },
  { icon: Gem, title: "Materials with integrity", body: "Gold, silver and stones are sourced from partners we have worked with for decades." },
  { icon: HeartHandshake, title: "Service for life", body: "Cleaning, inspection and resizing support for as long as you own the piece." },
  { icon: Leaf, title: "Small batches", body: "We produce deliberately little, so nothing is rushed and nothing is wasted." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-gold/15">
        <div className="container-lux grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="eyebrow">The house of AURELIA</p>
            <h1 className="display mt-4 text-4xl text-ivory sm:text-5xl lg:text-6xl">
              Made slowly.
              <br />
              <span className="italic gold-text">Worn forever.</span>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-stone">
              A Pakistan-based house of fine jewellery, founded in Lahore in 1998. Three
              generations of goldsmiths, one standard: make only what can be passed on.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-gold">Explore the collection <ArrowRight className="h-3.5 w-3.5" /></Link>
              <Link href="/contact" className="btn-outline">Visit the atelier</Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 border border-gold/20" aria-hidden="true" />
            <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
              <Image
                src="/images/story.svg"
                alt="Inside the AURELIA atelier"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-lux grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow">Our philosophy</p>
          <h2 className="display mt-3 text-3xl text-ivory sm:text-4xl">
            Jewellery should carry memory.
          </h2>
        </div>
        <div className="space-y-4 text-sm leading-relaxed text-stone text-pretty sm:text-[15px]">
          <p>
            A wedding set is not simply gold and stones — it is the morning of a wedding,
            the hands of a mother fastening a necklace, the quiet weight of a family
            history. We design with that future in mind.
          </p>
          <p>
            That is why our pieces are built with generous metal, secure clasps and
            finishes that age gracefully. It is also why we keep our collections small:
            each design must earn its place at the bench.
          </p>
          <p>
            Today AURELIA serves clients across Pakistan and beyond, but the process has
            not changed. A sketch, a wax model, a hand-set stone, a final polish — and a
            piece that is ready to become an heirloom.
          </p>
        </div>
      </section>

      <section className="border-y border-gold/15 bg-ink/40 py-16 lg:py-24">
        <div className="container-lux">
          <p className="eyebrow">The journey</p>
          <h2 className="display mt-3 text-3xl text-ivory sm:text-4xl">A quiet evolution</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((item, index) => (
              <Reveal key={item.year} delay={index * 0.06}>
                <div className="relative border-t border-gold/25 pt-5">
                  <span className="absolute -top-[3px] left-0 h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                  <p className="font-serif text-3xl text-gold">{item.year}</p>
                  <h3 className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-lux py-16 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2">
          {VALUES.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.05}>
              <div className="card-lux flex h-full gap-5 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/25 text-gold">
                  <value.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-ivory">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{value.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-gold/20 bg-gradient-to-br from-charcoal to-ink p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow">A private visit</p>
            <p className="mt-2 font-serif text-3xl text-ivory">See the craft in person.</p>
            <p className="mt-2 text-sm text-stone">
              Book a salon appointment in Lahore, Karachi or Islamabad.
            </p>
          </div>
          <Link href="/contact" className="btn-gold shrink-0">Book an appointment</Link>
        </div>

        <p className="mt-8 max-w-3xl text-[10px] leading-relaxed text-stone/50">
          This is a demonstration storefront. Brand history, addresses, statistics and
          timelines shown here are illustrative sample content, not factual claims about a
          real business.
        </p>
      </section>
    </div>
  );
}
