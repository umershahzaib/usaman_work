"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Package,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import type { Product } from "@/types";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useMounted } from "@/hooks/useMounted";
import { Price } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Stars } from "@/components/ui/Stars";
import { categoryMap } from "@/data/categories";
import { cn, discountPercent, formatPKR } from "@/lib/utils";

const SECTIONS = [
  {
    title: "Details & specifications",
    content: (product: Product) => (
      <dl className="grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
        <div className="flex justify-between gap-4 border-b border-gold/10 pb-2 sm:block sm:border-0 sm:pb-0">
          <dt className="text-stone">Material</dt>
          <dd className="text-ivory/85 sm:mt-0.5">{product.material}</dd>
        </div>
        {product.purity && (
          <div className="flex justify-between gap-4 border-b border-gold/10 pb-2 sm:block sm:border-0 sm:pb-0">
            <dt className="text-stone">Purity</dt>
            <dd className="text-ivory/85 sm:mt-0.5">{product.purity}</dd>
          </div>
        )}
        {product.weight && (
          <div className="flex justify-between gap-4 border-b border-gold/10 pb-2 sm:block sm:border-0 sm:pb-0">
            <dt className="text-stone">Weight</dt>
            <dd className="text-ivory/85 sm:mt-0.5">{product.weight}</dd>
          </div>
        )}
        {product.diamondSpecs && (
          <div className="flex justify-between gap-4 border-b border-gold/10 pb-2 sm:block sm:border-0 sm:pb-0">
            <dt className="text-stone">Stones</dt>
            <dd className="text-ivory/85 sm:mt-0.5">{product.diamondSpecs}</dd>
          </div>
        )}
        {typeof product.makingCharges === "number" && (
          <div className="flex justify-between gap-4 border-b border-gold/10 pb-2 sm:block sm:border-0 sm:pb-0">
            <dt className="text-stone">Making charges</dt>
            <dd className="text-ivory/85 sm:mt-0.5">{formatPKR(product.makingCharges)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4 border-b border-gold/10 pb-2 sm:block sm:border-0 sm:pb-0">
          <dt className="text-stone">Reference</dt>
          <dd className="text-ivory/85 sm:mt-0.5">{product.id.toUpperCase()}</dd>
        </div>
      </dl>
    ),
  },
  {
    title: "Delivery & returns",
    content: () => (
      <ul className="space-y-2.5 text-sm text-stone">
        <li className="flex gap-2.5">
          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          Insured nationwide delivery in 2–4 working days. Free over Rs. 25,000.
        </li>
        <li className="flex gap-2.5">
          <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          14-day returns on unworn pieces in original packaging.
        </li>
        <li className="flex gap-2.5">
          <Package className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          Every order arrives in a signature AURELIA box with care card.
        </li>
      </ul>
    ),
  },
  {
    title: "Care & craftsmanship",
    content: () => (
      <div className="space-y-3 text-sm text-stone">
        <p>
          Store each piece separately in its pouch. Avoid perfume, chlorine and harsh
          chemicals; wipe gently with the supplied cloth after wear.
        </p>
        <p>
          Complimentary lifetime cleaning and inspection at any AURELIA boutique. Demo
          specifications are illustrative and do not constitute a gemological certificate.
        </p>
      </div>
    ),
  },
];

export function ProductDetailPanel({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCart((s) => s.addItem);
  const mounted = useMounted();
  const wishlisted = useWishlist((s) => s.ids.includes(product.id));
  const toggleWishlist = useWishlist((s) => s.toggle);

  const [size, setSize] = useState<string | undefined>(product.sizes?.[0]);
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState(0);

  const discount = discountPercent(product.price, product.salePrice);
  const active = mounted && wishlisted;
  const soldOut = !product.inStock || product.stock <= 0;

  return (
    <div>
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-stone">
        <Link href="/" className="hover:text-gold">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" className="hover:text-gold">Shop</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/collections/${product.category}`} className="hover:text-gold">
          {categoryMap[product.category]?.name}
        </Link>
      </nav>

      <p className="eyebrow">{categoryMap[product.category]?.name}</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight text-ivory sm:text-5xl">
        {product.name}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Stars rating={product.rating} reviewCount={product.reviewCount} size="md" />
        <span className="h-3 w-px bg-gold/25" aria-hidden="true" />
        <span className="text-[10px] uppercase tracking-[0.18em] text-stone">
          Ref. {product.id.toUpperCase()}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Price price={product.price} salePrice={product.salePrice} size="lg" />
        {discount && (
          <span className="bg-wine px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory">
            Save {discount}%
          </span>
        )}
      </div>
      <p className="mt-1.5 text-[11px] text-stone">
        Inclusive of making charges · demo pricing in PKR
      </p>

      <p className="mt-6 text-sm leading-relaxed text-stone text-pretty">{product.description}</p>

      <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px]">
        <span
          className={cn(
            "inline-flex items-center gap-1.5",
            soldOut ? "text-stone" : "text-gold",
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              soldOut ? "bg-stone" : "bg-gold",
            )}
          />
          {soldOut
            ? "Currently unavailable"
            : product.stock <= 5
              ? `Only ${product.stock} left in stock`
              : "In stock — ready to ship"}
        </span>
        <span className="inline-flex items-center gap-1.5 text-stone">
          <ShieldCheck className="h-3.5 w-3.5 text-gold" /> 14-day returns
        </span>
      </div>

      {product.sizes && product.sizes.length > 0 && (
        <div className="mt-7">
          <div className="flex items-center justify-between">
            <p className="label-lux mb-0">Select size</p>
            <Link href="/contact#faqs" className="text-[10px] uppercase tracking-[0.16em] text-gold hover:text-champagne">
              Size guide
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                aria-pressed={size === option}
                className={cn(
                  "min-w-11 border px-3 py-2.5 text-xs transition-colors",
                  size === option
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-gold/20 text-stone hover:border-gold/60 hover:text-ivory",
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-stretch gap-3">
        <QuantityStepper
          value={qty}
          onChange={setQty}
          max={Math.min(10, Math.max(1, product.stock))}
          className="h-[46px]"
        />
        <button
          type="button"
          disabled={soldOut}
          onClick={() => addItem(product, qty, size)}
          className="btn-gold min-w-[180px] flex-1"
        >
          Add to bag
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={active}
          aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "grid h-[46px] w-[46px] place-items-center border transition-colors",
            active
              ? "border-gold bg-gold/10 text-gold"
              : "border-gold/25 text-stone hover:border-gold hover:text-gold",
          )}
        >
          <Heart className={cn("h-4 w-4", active && "fill-current")} />
        </button>
      </div>

      <button
        type="button"
        disabled={soldOut}
        onClick={() => {
          addItem(product, qty, size);
          router.push("/checkout");
        }}
        className="btn-ivory mt-3 w-full"
      >
        Buy it now
      </button>

      <div className="mt-5 grid grid-cols-3 gap-2 border border-gold/15 p-3 text-center">
        {[
          { icon: Truck, label: "Free over Rs. 25k" },
          { icon: Sparkles, label: "Signature packaging" },
          { icon: ShieldCheck, label: "Lifetime care" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1.5 py-1">
            <Icon className="h-4 w-4 text-gold" />
            <span className="text-[9px] uppercase leading-tight tracking-[0.1em] text-stone">
              {label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 divide-y divide-gold/15 border-y border-gold/15">
        {SECTIONS.map((section, index) => {
          const open = openSection === index;
          return (
            <div key={section.title}>
              <button
                type="button"
                onClick={() => setOpenSection(open ? -1 : index)}
                aria-expanded={open}
                className="flex w-full items-center justify-between py-4 text-left"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory">
                  {section.title}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-gold transition-transform duration-300",
                    open && "rotate-180",
                  )}
                />
              </button>
              <div className={cn("overflow-hidden transition-all duration-300", open ? "pb-5" : "hidden")}>
                {section.content(product)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
