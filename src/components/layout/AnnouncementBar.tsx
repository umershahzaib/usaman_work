import { cn } from "@/lib/utils";

export function AnnouncementBar() {
  const messages = [
    "Complimentary insured delivery over Rs. 25,000",
    "Handcrafted in Pakistan since 1998",
    "14-day returns & lifetime care",
    "Bridal appointments now open",
  ];
  const strip = [...messages, ...messages];

  return (
    <div className="relative overflow-hidden border-b border-gold/15 bg-ink text-gold">
      <div className="flex w-max animate-marquee items-center py-2.5 hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {strip.map((message, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className="px-6 text-[9px] font-medium uppercase tracking-[0.28em] sm:text-[10px]">
                  {message}
                </span>
                <span className={cn("h-1 w-1 rotate-45 bg-gold/60")} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
