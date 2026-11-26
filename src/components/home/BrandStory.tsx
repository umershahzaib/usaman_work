import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const values = [
  { value: "27", label: "Years of craft" },
  { value: "9k+", label: "Pieces delivered" },
  { value: "100%", label: "Insured shipping" },
];

export function BrandStory() {
  return (
    <section className="bg-ivory text-noir">
      <div className="container-lux grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand/60">
            <Image
              src="/images/story.svg"
              alt="AURELIA atelier craftsmanship"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-3 max-w-[220px] border border-noir/10 bg-ivory p-5 shadow-xl shadow-noir/10 sm:-right-8">
            <p className="font-serif text-3xl text-noir">Since 1998</p>
            <p className="mt-1.5 text-[10px] uppercase leading-relaxed tracking-[0.18em] text-noir/55">
              Three generations of goldsmiths in the heart of Lahore
            </p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.38em] text-gold-deep sm:text-[11px]">
            Our story
          </p>
          <h2 className="display mt-5 text-4xl text-noir sm:text-5xl lg:text-[3.5rem]">
            Heirlooms in the making,
            <span className="italic text-gold-deep"> never in a hurry.</span>
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-noir/70 text-pretty sm:text-[15px]">
            <p>
              AURELIA began as a single workshop in Lahore, where a family of goldsmiths
              shaped commissions for brides and collectors by hand. Today the house spans
              six collections, but every piece still passes through the same bench.
            </p>
            <p>
              We work in small batches, finish by hand and refuse to rush what should last
              generations. The result is jewellery with weight, warmth and a story — made
              to be worn now and passed on later.
            </p>
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-4 border-y border-noir/10 py-6">
            {values.map((item) => (
              <div key={item.label}>
                <dd className="font-serif text-3xl text-noir sm:text-4xl">{item.value}</dd>
                <dd className="mt-1 text-[9px] uppercase tracking-[0.18em] text-noir/50">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-noir transition-colors hover:text-gold-deep sm:text-[11px]"
          >
            Read the full story
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
