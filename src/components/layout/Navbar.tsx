"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { categories } from "@/data/categories";
import { cartCount, useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUi } from "@/store/ui";
import { useMounted } from "@/hooks/useMounted";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/collections/bridal" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const POPULAR = ["Gold rings", "Bridal sets", "Diamond", "Silver", "Men's chains"];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const mounted = useMounted();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");

  const items = useCart((s) => s.items);
  const openCart = useCart((s) => s.open);
  const wishlistIds = useWishlist((s) => s.ids);

  const mobileNavOpen = useUi((s) => s.mobileNavOpen);
  const setMobileNavOpen = useUi((s) => s.setMobileNavOpen);
  const searchOpen = useUi((s) => s.searchOpen);
  const setSearchOpen = useUi((s) => s.setSearchOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileNavOpen(false);
    setSearchOpen(false);
  }, [pathname, setMobileNavOpen, setSearchOpen]);

  useEffect(() => {
    const lock = mobileNavOpen || searchOpen;
    document.body.style.overflow = lock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileNavOpen, searchOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setMobileNavOpen, setSearchOpen]);

  const count = mounted ? cartCount(items) : 0;
  const wishCount = mounted ? wishlistIds.length : 0;

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  const isActive = (href: string) =>
    href === "/collections"
      ? pathname.startsWith("/collections")
      : pathname === href;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-gold/15 bg-noir/92 backdrop-blur-xl"
            : "border-b border-transparent bg-noir/60 backdrop-blur-md",
        )}
      >
        <div className="container-lux flex h-[68px] items-center justify-between gap-4 sm:h-[76px]">
          {/* Mobile menu */}
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="grid h-10 w-10 place-items-center text-ivory transition-colors hover:text-gold lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileNavOpen}
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Desktop nav */}
          <nav className="hidden flex-1 items-center gap-8 lg:flex" aria-label="Main">
            {NAV_LINKS.map((link) =>
              link.label === "Collections" ? (
                <div key={link.href} className="group relative">
                  <Link
                    href={link.href}
                    className={cn(
                      "inline-flex items-center gap-1.5 py-2 text-[10px] font-medium uppercase tracking-[0.24em] transition-colors",
                      isActive(link.href) ? "text-gold" : "text-ivory/80 hover:text-gold",
                    )}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-5 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="panel grid grid-cols-2 gap-1 p-4 shadow-2xl shadow-black/60">
                      {categories.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/collections/${category.slug}`}
                          className="group/item flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-gold/5"
                        >
                          <span>
                            <span className="block font-serif text-lg text-ivory transition-colors group-hover/item:text-gold">
                              {category.name}
                            </span>
                            <span className="block text-[10px] uppercase tracking-[0.18em] text-stone">
                              {category.tagline}
                            </span>
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-gold opacity-0 transition-all duration-300 group-hover/item:translate-x-1 group-hover/item:opacity-100" />
                        </Link>
                      ))}
                      <Link
                        href="/collections"
                        className="col-span-2 mt-2 flex items-center justify-between border-t border-gold/15 px-4 pt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold"
                      >
                        View all collections
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "py-2 text-[10px] font-medium uppercase tracking-[0.24em] transition-colors",
                    isActive(link.href) ? "text-gold" : "text-ivory/80 hover:text-gold",
                  )}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          {/* Wordmark */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
            aria-label="AURELIA home"
          >
            <Wordmark tagline />
          </Link>

          {/* Actions */}
          <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid h-10 w-10 place-items-center text-ivory/80 transition-colors hover:text-gold"
              aria-label="Search jewellery"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Link
              href="/account"
              className="hidden h-10 w-10 place-items-center text-ivory/80 transition-colors hover:text-gold sm:grid"
              aria-label="Your account"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/wishlist"
              className="relative hidden h-10 w-10 place-items-center text-ivory/80 transition-colors hover:text-gold sm:grid"
              aria-label={`Wishlist${wishCount ? `, ${wishCount} items` : ""}`}
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishCount > 0 && (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-bold text-noir">
                  {wishCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative grid h-10 w-10 place-items-center text-ivory/80 transition-colors hover:text-gold"
              aria-label={`Shopping bag${count ? `, ${count} items` : ""}`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {count > 0 && (
                <span className="absolute right-0.5 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-bold text-noir">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ---------- Search overlay ---------- */}
      <div
        className={cn(
          "fixed inset-0 z-[70] transition-all duration-300",
          searchOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
      >
        <button
          type="button"
          className="absolute inset-0 bg-noir/80 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
          aria-label="Close search"
        />
        <div
          className={cn(
            "relative border-b border-gold/20 bg-ink px-5 pb-10 pt-6 transition-transform duration-500 sm:px-10",
            searchOpen ? "translate-y-0" : "-translate-y-6",
          )}
        >
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="eyebrow">Search the house</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="grid h-9 w-9 place-items-center text-stone transition-colors hover:text-gold"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={submitSearch} className="flex items-center gap-3 border-b border-gold/30 pb-3">
              <Search className="h-5 w-5 text-gold" />
              <input
                autoFocus={searchOpen}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try “Noor gold ring” or “bridal set”"
                className="w-full bg-transparent py-2 font-serif text-xl text-ivory outline-none placeholder:text-stone/70 sm:text-2xl"
                aria-label="Search products"
              />
              <button type="submit" className="btn-gold hidden sm:inline-flex">
                Search
              </button>
            </form>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[10px] uppercase tracking-[0.22em] text-stone">Popular</span>
              {POPULAR.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    router.push(`/shop?q=${encodeURIComponent(term)}`);
                  }}
                  className="border border-gold/20 px-3 py-1.5 text-[11px] text-ivory/80 transition-colors hover:border-gold/60 hover:text-gold"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Mobile nav ---------- */}
      <div
        className={cn(
          "fixed inset-0 z-[80] lg:hidden",
          mobileNavOpen ? "visible" : "invisible",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <button
          type="button"
          className={cn(
            "absolute inset-0 bg-noir/80 backdrop-blur-sm transition-opacity duration-300",
            mobileNavOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close menu"
        />
        <div
          className={cn(
            "relative flex h-full w-[86%] max-w-sm flex-col border-r border-gold/20 bg-ink transition-transform duration-500",
            mobileNavOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-gold/15 px-6 py-5">
            <Wordmark tagline />
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              className="grid h-9 w-9 place-items-center text-stone hover:text-gold"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "border-b border-gold/10 py-4 font-serif text-2xl transition-colors",
                    isActive(link.href) ? "text-gold" : "text-ivory hover:text-gold",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="eyebrow mt-8 mb-3">Collections</p>
            <div className="flex flex-col gap-3">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/collections/${category.slug}`}
                  className="flex items-center justify-between text-sm text-ivory/80 hover:text-gold"
                >
                  {category.name}
                  <ArrowRight className="h-3.5 w-3.5 text-gold/60" />
                </Link>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Link href="/wishlist" className="btn-outline w-full">
                <Heart className="h-3.5 w-3.5" /> Wishlist
              </Link>
              <Link href="/account" className="btn-ghost w-full">
                <User className="h-3.5 w-3.5" /> Account
              </Link>
            </div>
          </div>
          <div className="border-t border-gold/15 px-6 py-5 text-[10px] uppercase tracking-[0.22em] text-stone">
            Lahore · Karachi · Islamabad
          </div>
        </div>
      </div>
    </>
  );
}
