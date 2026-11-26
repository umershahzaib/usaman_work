# AURELIA — Luxury Jewellery Storefront

A complete, production-style (demo-data) e-commerce experience for a Pakistan-based
fine jewellery house. Built with the Next.js App Router, TypeScript, Tailwind CSS v4,
Framer Motion and Zustand.

**Tagline:** _Elegance That Lives Forever._

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## What is included

| Area | Details |
| --- | --- |
| Homepage | Announcement marquee, sticky nav, cinematic hero, 6 collections, signature edit, brand story, new arrivals, bridal campaign, promise pillars, testimonials, newsletter, footer |
| Collections | Overview page + six category pages (`/collections/[category]`) with subcategory shortcuts |
| Shop | `/shop` with search, collection/type filters, PKR price bands, in-stock and sale filters, sorting, quick view, wishlist |
| Product | `/product/[slug]` — gallery with thumbnails and hover zoom, PKR pricing, specs, sizes, stock, quantity, add to cart, buy now, wishlist, delivery/returns and care accordions, related pieces, Product JSON-LD |
| Cart | Slide-in drawer + `/cart` page, persisted in `localStorage`, free-delivery progress |
| Checkout | Pakistani address form (province/city/area/postal code), phone & email validation, standard/express delivery, COD / Bank Transfer / Easypaisa / JazzCash / Card selection, promo code `AURELIA10`, order summary, demo confirmation saved locally |
| Wishlist | `/wishlist`, persisted, move-to-bag flow |
| Auth | `/auth` demo sign-in/sign-up, optional Supabase Auth, `/account` profile + local demo order history |
| Admin | `/admin` dashboard (stats, orders with status updates, products, inventory, collection mix) behind a server-set HTTP-only cookie; `/admin/login` |
| Content | About, Contact + FAQs, Privacy, Terms, custom 404, loading state, sitemap and robots |
| Artwork | 13 original SVG illustrations — no external image dependencies |

## Demo data disclosure

All products, prices (PKR), specifications, ratings, orders and customers are
**sample data**. No payment is charged, no order is fulfilled, and no
certification or metal assay is claimed. Checkout and admin changes are held in
the browser session only.

## Configuration (optional)

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

### Admin access

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` to enable real credential login at
`/admin/login`. The API verifies them server-side and issues an HTTP-only cookie.
When these variables are **not** set, the login page offers an explicitly
labelled **demo dashboard** session — it grants no real privileges and demo
cookies are rejected as soon as credentials are configured.

### Supabase (optional)

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to use
Supabase Auth for sign-up/sign-in and session restore. Without them the auth
flow runs in clearly-labelled local demo mode. (Order history remains
illustrative in either mode.)

### Site URL

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin for canonical URLs, the
sitemap and robots.txt. Defaults to `https://aurelia.pk`.

## Cart promo code

`AURELIA10` — 10% demo discount, applied in the checkout summary.

## Delivery rules (demo)

- Standard: Rs. 250, free over Rs. 25,000
- Express: Rs. 650
- Cash on Delivery available nationwide (demo)

## Structure

```
src/
  app/
    (storefront)/   all shopfront routes (home, shop, collections, product,
                    cart, checkout, wishlist, auth, account, about, contact,
                    privacy, terms) with the shared storefront layout
    admin/          standalone dashboard + login (no storefront chrome)
    api/            admin login/logout route handlers
    layout.tsx      root document shell, fonts and metadata
    not-found.tsx   global 404
    sitemap.ts, robots.ts, icon.svg
  components/       layout, home, products, cart, checkout, admin, auth, ui
  data/             demo catalogue (32 products), categories, testimonials, orders
  lib/              PKR/phone helpers, delivery constants, local orders, Supabase
  store/            Zustand stores: cart, wishlist, auth, UI
  types/            shared TypeScript models
public/images/      original SVG artwork (no external image dependencies)
```
