"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Gem, Star } from "lucide-react";

const stats = [
  { value: "1998", label: "House founded" },
  { value: "32", label: "Signature pieces" },
  { value: "4.9", label: "Client rating" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.9,
      delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  return (
    <section className="relative overflow-hidden border-b border-gold/15 bg-noir">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-gold/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 bottom-0 h-[420px] w-[420px] rounded-full bg-wine/20 blur-[120px]"
      />

      <div className="container-lux relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="max-w-xl">
          <motion.p {...fade(0)} className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            The House of AURELIA · Lahore
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="display mt-6 text-[2.9rem] text-ivory sm:text-6xl lg:text-[4.6rem]"
          >
            Elegance that
            <br />
            <span className="italic gold-text">lives forever.</span>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 max-w-md text-sm leading-relaxed text-stone text-pretty sm:text-[15px]"
          >
            Fine jewellery shaped by generations of Pakistani craftsmanship — gold,
            diamond, silver and bridal pieces made to mark the moments that matter.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/shop" className="btn-gold">
              Shop the collection <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/collections/bridal" className="btn-outline">
              Discover bridal
            </Link>
          </motion.div>

          <motion.dl
            {...fade(0.32)}
            className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-gold/15 pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-2xl text-champagne sm:text-3xl">{stat.value}</dd>
                <dd className="mt-1 text-[9px] uppercase tracking-[0.2em] text-stone">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="absolute -inset-3 border border-gold/20" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
            <Image
              src="/images/hero.svg"
              alt="AURELIA gold and diamond fine jewellery"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 46vw"
              className="animate-kenburns object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/45 via-transparent to-transparent" />
          </div>

          <div className="absolute -left-4 bottom-8 flex items-center gap-3 border border-gold/30 bg-noir/85 px-4 py-3 backdrop-blur sm:-left-8">
            <Gem className="h-5 w-5 text-gold" />
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-stone">Certified craft</p>
              <p className="font-serif text-sm text-ivory">22k · 18k · 925 silver</p>
            </div>
          </div>

          <div className="absolute -right-3 top-6 flex flex-col items-center border border-gold/30 bg-noir/85 px-3.5 py-3 backdrop-blur sm:-right-6">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            <p className="mt-1 font-serif text-lg text-ivory">4.9</p>
            <p className="text-[8px] uppercase tracking-[0.18em] text-stone">Rated</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
