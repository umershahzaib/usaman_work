import { Gem, HeartHandshake, ShieldCheck, Truck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    icon: Gem,
    title: "Hand-finished craft",
    body: "Every setting, polish and clasp is completed by hand at our Lahore atelier.",
  },
  {
    icon: ShieldCheck,
    title: "Honest specifications",
    body: "Clear, demo-labelled details on metal, weight and stones — no vague claims.",
  },
  {
    icon: Truck,
    title: "Insured delivery",
    body: "Tracked, insured shipping across Pakistan, complimentary over Rs. 25,000.",
  },
  {
    icon: HeartHandshake,
    title: "Lifetime care",
    body: "Complimentary cleaning, inspection and resizing support for every piece.",
  },
];

export function WhyAurelia() {
  return (
    <section className="border-y border-gold/10 bg-ink/50 py-20 lg:py-28">
      <div className="container-lux">
        <SectionHeading
          eyebrow="The AURELIA promise"
          title="Why collectors return"
          description="Luxury is not only how a piece looks — it is how it is made, explained and cared for."
          align="center"
        />
        <div className="mt-14 grid gap-px overflow-hidden border border-gold/15 bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.06}>
              <div className="group h-full bg-noir p-7 transition-colors duration-500 hover:bg-charcoal/80 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center border border-gold/25 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold/10">
                    <pillar.icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-3xl text-gold/20">0{index + 1}</span>
                </div>
                <h3 className="mt-6 font-serif text-xl text-ivory">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
