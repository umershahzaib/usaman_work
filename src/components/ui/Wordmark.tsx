import { cn } from "@/lib/utils";

interface WordmarkProps {
  className?: string;
  tagline?: boolean;
  as?: "span" | "div";
}

export function Wordmark({ className, tagline = false, as = "span" }: WordmarkProps) {
  const Tag = as;
  return (
    <Tag className={cn("inline-flex flex-col items-center", className)}>
      <span className="font-serif text-[1.55rem] font-medium leading-none tracking-[0.34em] text-ivory sm:text-[1.75rem]">
        AURELIA
      </span>
      {tagline && (
        <span className="mt-1.5 text-[8px] uppercase tracking-[0.5em] text-gold">
          Fine Jewellery
        </span>
      )}
    </Tag>
  );
}
