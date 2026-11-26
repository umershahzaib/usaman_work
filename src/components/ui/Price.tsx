import { cn, formatPKR } from "@/lib/utils";

interface PriceProps {
  price: number;
  salePrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Price({ price, salePrice, size = "md", className }: PriceProps) {
  const onSale = Boolean(salePrice && salePrice < price);
  const sizes = {
    sm: "text-sm",
    md: "text-[15px]",
    lg: "text-2xl",
  } as const;

  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5", sizes[size], className)}>
      <span className={cn("font-medium tracking-wide", onSale ? "text-champagne" : "text-ivory")}>
        {formatPKR(onSale ? (salePrice as number) : price)}
      </span>
      {onSale && (
        <span className="text-xs text-stone line-through decoration-stone/60">
          {formatPKR(price)}
        </span>
      )}
    </span>
  );
}
