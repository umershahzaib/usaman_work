import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function BridalCampaign() {
  return (
    <section className="relative overflow-hidden border-y border-gold/15">
      <div className="absolute inset-0">
        <Image
          src="/images/bridal-wide.svg"
          alt="AURELIA bridal jewellery"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/80 to-noir/20" />
      </div>

      <div className="container-lux relative py-24 lg:py-32">
        <div className="max-w-xl">
          <p className="eyebrow">The bridal edit</p>
          <h2 className="display mt-5 text-4xl text-ivory sm:text-5xl lg:text-6xl">
            For the day you
            <br />
            <span className="italic gold-text">remember forever.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-sand/80 text-pretty sm:text-[15px]">
            Polki, kundan and hand-set gold inspired by Mughal artistry. Book a private
            appointment and let our bridal team compose a look around you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/collections/bridal" className="btn-gold">
              Explore bridal <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/contact" className="btn-outline">
              Book an appointment
            </Link>
          </div>
          <p className="mt-8 text-[9px] uppercase tracking-[0.22em] text-stone">
            Lahore · Karachi · Islamabad · by appointment
          </p>
        </div>
      </div>
    </section>
  );
}
