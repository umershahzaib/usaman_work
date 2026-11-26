"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  name: string;
  badge?: string | null;
}

export function ProductGallery({ images, name, badge }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const frame = useRef<HTMLDivElement>(null);

  const current = images[active] ?? images[0];

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect) return;
    setOrigin({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      <div className="flex gap-3 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View image ${index + 1} of ${name}`}
            aria-pressed={active === index}
            className={cn(
              "relative h-20 w-16 shrink-0 overflow-hidden border transition-all sm:h-24 sm:w-20",
              active === index
                ? "border-gold"
                : "border-gold/15 opacity-60 hover:opacity-100",
            )}
          >
            <Image src={image} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      <div
        ref={frame}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMove}
        className="group relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden border border-gold/15 bg-charcoal"
      >
        <Image
          key={current}
          src={current}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover transition-transform duration-500 ease-out"
          style={{
            transform: zoom ? "scale(1.6)" : "scale(1)",
            transformOrigin: `${origin.x}% ${origin.y}%`,
          }}
        />
        {badge && (
          <span className="absolute left-4 top-4 bg-ivory px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-noir">
            {badge}
          </span>
        )}
        <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-noir/60 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.16em] text-ivory/80 backdrop-blur">
          <ZoomIn className="h-3 w-3" /> Hover to zoom
        </span>
      </div>
    </div>
  );
}
