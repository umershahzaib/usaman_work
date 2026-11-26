"use client";

import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal, Search, X } from "lucide-react";
import type { Product } from "@/types";
import { categories } from "@/data/categories";
import { ProductCard } from "@/components/products/ProductCard";
import { cn, effectivePrice } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest" | "rating";

const SORTS: Array<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

const PRICE_BANDS = [
  { id: "all", label: "All prices", min: 0, max: Infinity },
  { id: "under-50", label: "Under Rs. 50,000", min: 0, max: 50000 },
  { id: "50-150", label: "Rs. 50,000 – 150,000", min: 50000, max: 150000 },
  { id: "150-300", label: "Rs. 150,000 – 300,000", min: 150000, max: 300000 },
  { id: "above-300", label: "Above Rs. 300,000", min: 300000, max: Infinity },
];

interface ShopClientProps {
  products: Product[];
  initialQuery?: string;
  initialCategory?: string;
  initialType?: string;
}

export function ShopClient({
  products,
  initialQuery = "",
  initialCategory = "all",
  initialType = "all",
}: ShopClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [activeType, setActiveType] = useState<string>(initialType);
  const [priceBand, setPriceBand] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => setQuery(initialQuery), [initialQuery]);
  useEffect(() => setActiveCategory(initialCategory), [initialCategory]);

  const types = useMemo(() => {
    if (activeCategory === "all") return [];
    return categories.find((c) => c.slug === activeCategory)?.subcategories ?? [];
  }, [activeCategory]);

  useEffect(() => {
    setActiveType(activeCategory === initialCategory ? initialType : "all");
  }, [activeCategory, initialCategory, initialType]);

  const filtered = useMemo(() => {
    const band = PRICE_BANDS.find((b) => b.id === priceBand) ?? PRICE_BANDS[0];
    const q = query.trim().toLowerCase();

    const list = products.filter((product) => {
      if (activeCategory !== "all" && product.category !== activeCategory) return false;
      if (activeType !== "all" && product.subcategory !== activeType) return false;
      if (inStockOnly && !product.inStock) return false;
      if (onSaleOnly && !product.salePrice) return false;
      const price = effectivePrice(product.price, product.salePrice);
      if (price < band.min || price > band.max) return false;
      if (q) {
        const haystack = `${product.name} ${product.material} ${product.category} ${product.subcategory} ${product.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    switch (sort) {
      case "price-asc":
        list.sort(
          (a, b) =>
            effectivePrice(a.price, a.salePrice) - effectivePrice(b.price, b.salePrice),
        );
        break;
      case "price-desc":
        list.sort(
          (a, b) =>
            effectivePrice(b.price, b.salePrice) - effectivePrice(a.price, a.salePrice),
        );
        break;
      case "newest":
        list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort(
          (a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)),
        );
    }
    return list;
  }, [products, query, activeCategory, activeType, priceBand, inStockOnly, onSaleOnly, sort]);

  const activeFilterCount =
    (activeCategory !== "all" ? 1 : 0) +
    (activeType !== "all" ? 1 : 0) +
    (priceBand !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0);

  function resetFilters() {
    setActiveCategory("all");
    setActiveType("all");
    setPriceBand("all");
    setInStockOnly(false);
    setOnSaleOnly(false);
    setQuery("");
  }

  const filterPanel = (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-3">Collection</p>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "flex items-center justify-between py-1.5 text-left text-sm transition-colors",
              activeCategory === "all" ? "text-gold" : "text-stone hover:text-ivory",
            )}
          >
            All pieces
            <span className="text-[10px]">{products.length}</span>
          </button>
          {categories.map((category) => {
            const count = products.filter((p) => p.category === category.slug).length;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => setActiveCategory(category.slug)}
                className={cn(
                  "flex items-center justify-between py-1.5 text-left text-sm transition-colors",
                  activeCategory === category.slug ? "text-gold" : "text-stone hover:text-ivory",
                )}
              >
                {category.name}
                <span className="text-[10px]">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {types.length > 0 && (
        <div>
          <p className="eyebrow mb-3">Type</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveType("all")}
              className={cn(
                "border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors",
                activeType === "all"
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-gold/20 text-stone hover:border-gold/50",
              )}
            >
              All
            </button>
            {types.map((type) => (
              <button
                key={type.slug}
                type="button"
                onClick={() => setActiveType(type.slug)}
                className={cn(
                  "border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors",
                  activeType === type.slug
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-gold/20 text-stone hover:border-gold/50",
                )}
              >
                {type.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="eyebrow mb-3">Price</p>
        <div className="flex flex-col gap-1">
          {PRICE_BANDS.map((band) => (
            <button
              key={band.id}
              type="button"
              onClick={() => setPriceBand(band.id)}
              className={cn(
                "py-1.5 text-left text-sm transition-colors",
                priceBand === band.id ? "text-gold" : "text-stone hover:text-ivory",
              )}
            >
              {band.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Availability</p>
        <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm text-stone">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#c9a86a]"
          />
          In stock only
        </label>
        <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm text-stone">
          <input
            type="checkbox"
            checked={onSaleOnly}
            onChange={(e) => setOnSaleOnly(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#c9a86a]"
          />
          On sale
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold hover:text-champagne"
        >
          <X className="h-3.5 w-3.5" /> Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-28">{filterPanel}</div>
      </aside>

      <div>
        <div className="flex flex-col gap-4 border-b border-gold/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search pieces…"
              aria-label="Search pieces"
              className="input-lux pl-10"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="inline-flex items-center gap-2 border border-gold/25 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
              {activeFilterCount > 0 && (
                <span className="grid h-4 w-4 place-items-center rounded-full bg-gold text-[9px] text-noir">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <p className="text-[10px] uppercase tracking-[0.18em] text-stone">
              {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </p>
            <label className="flex items-center gap-2">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="input-lux w-auto min-w-[160px] cursor-pointer py-2.5 text-xs"
              >
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-dashed border-gold/20 px-6 py-24 text-center">
            <p className="font-serif text-3xl text-ivory">No pieces found</p>
            <p className="mt-3 max-w-sm text-sm text-stone">
              Try a different search, or clear your filters to explore the full collection.
            </p>
            <button type="button" onClick={resetFilters} className="btn-outline mt-8">
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 3} />
            ))}
          </div>
        )}
      </div>

      {/* mobile filters */}
      <div
        className={cn(
          "fixed inset-0 z-[85] lg:hidden",
          filtersOpen ? "visible" : "invisible",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
      >
        <button
          type="button"
          onClick={() => setFiltersOpen(false)}
          className={cn(
            "absolute inset-0 bg-noir/80 backdrop-blur-sm transition-opacity",
            filtersOpen ? "opacity-100" : "opacity-0",
          )}
          aria-label="Close filters"
        />
        <div
          className={cn(
            "absolute inset-y-0 right-0 w-[88%] max-w-sm overflow-y-auto border-l border-gold/20 bg-ink p-6 transition-transform duration-500",
            filtersOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="mb-6 flex items-center justify-between">
            <p className="font-serif text-2xl text-ivory">Refine</p>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="grid h-9 w-9 place-items-center text-stone hover:text-gold"
              aria-label="Close filters"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {filterPanel}
          <button
            type="button"
            onClick={() => setFiltersOpen(false)}
            className="btn-gold mt-8 w-full"
          >
            Show {filtered.length} pieces
          </button>
        </div>
      </div>
    </div>
  );
}
