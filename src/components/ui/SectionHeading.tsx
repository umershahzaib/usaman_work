import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: { label: string; href: string };
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2
          className={cn(
            "display text-4xl text-ivory sm:text-5xl lg:text-[3.4rem]",
            titleClassName,
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-stone text-pretty sm:text-[15px]">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="link-underline group inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-[11px]"
        >
          {action.label}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
