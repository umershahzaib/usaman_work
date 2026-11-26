import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Stars } from "@/components/ui/Stars";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section className="container-lux py-20 lg:py-28">
      <SectionHeading
        eyebrow="Client stories"
        title="Words from our collectors"
        description="Notes shared by clients across Pakistan. Names and reviews are illustrative demo content."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={(index % 3) * 0.06}>
            <figure className="card-lux flex h-full flex-col p-6">
              <Quote className="h-6 w-6 text-gold/50" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-sand/80">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-gold/15 pt-4">
                <Stars rating={testimonial.rating} />
                <p className="mt-2 font-serif text-lg text-ivory">{testimonial.name}</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-stone">
                  {testimonial.city}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
