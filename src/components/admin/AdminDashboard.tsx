"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  Boxes,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingCart,
  Tags,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import type { AdminOrder, OrderStatus } from "@/types";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { demoOrders } from "@/data/orders";
import { loadOrders, updateOrderStatus } from "@/lib/orders";
import { cn, formatDate, formatPKR } from "@/lib/utils";

type Tab = "overview" | "orders" | "products" | "categories";

const TABS: Array<{ id: Tab; label: string; icon: typeof LayoutDashboard }> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "products", label: "Products", icon: Package },
  { id: "categories", label: "Categories", icon: Tags },
];

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: "border-amber-300/30 bg-amber-300/5 text-amber-200",
  confirmed: "border-gold/30 bg-gold/5 text-gold",
  shipped: "border-sky-300/30 bg-sky-300/5 text-sky-200",
  delivered: "border-emerald-300/30 bg-emerald-300/5 text-emerald-200",
};

const PAYMENT_LABELS: Record<string, string> = {
  cod: "Cash on Delivery",
  "bank-transfer": "Bank Transfer",
  easypaisa: "Easypaisa",
  jazzcash: "JazzCash",
  online: "Card / Online",
};

export function AdminDashboard({ demo }: { demo: boolean }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [localOrders, setLocalOrders] = useState<AdminOrder[]>([]);
  const [overrides, setOverrides] = useState<Record<string, OrderStatus>>({});
  const [query, setQuery] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const mapped: AdminOrder[] = loadOrders().map((order) => ({
      id: order.id,
      customer: order.address.fullName,
      city: order.address.city,
      items: order.items.reduce((count, item) => count + item.qty, 0),
      total: order.total,
      status: order.status,
      date: order.createdAt,
      payment: PAYMENT_LABELS[order.paymentMethod] ?? order.paymentMethod,
    }));
    setLocalOrders(mapped);
  }, []);

  const orders = useMemo(() => {
    return [...localOrders, ...demoOrders].map((order) =>
      overrides[order.id] ? { ...order, status: overrides[order.id] } : order,
    );
  }, [localOrders, overrides]);

  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const lowStock = products.filter((product) => product.stock < 5);
  const inStock = products.filter((product) => product.inStock).length;
  const localIds = new Set(localOrders.map((order) => order.id));

  const filteredProducts = products.filter((product) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${product.name} ${product.category} ${product.id}`.toLowerCase().includes(q);
  });

  function changeStatus(id: string, status: OrderStatus) {
    setOverrides((prev) => ({ ...prev, [id]: status }));
    if (localIds.has(id)) updateOrderStatus(id, status);
  }

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-noir">
      <div className="border-b border-gold/15 bg-ink">
        <div className="container-lux flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-stone transition-colors hover:text-gold" aria-label="Back to store">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <p className="font-serif text-lg tracking-[0.2em] text-ivory">AURELIA</p>
              <p className="text-[8px] uppercase tracking-[0.3em] text-gold">Atelier dashboard</p>
            </div>
            {demo && (
              <span className="border border-gold/30 px-2.5 py-1 text-[8px] uppercase tracking-[0.16em] text-gold">
                Demo session
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-gold/20 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-stone transition-colors hover:border-gold/50 hover:text-gold"
            >
              View store <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={logout}
              disabled={loggingOut}
              className="inline-flex items-center gap-2 border border-gold/20 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-stone transition-colors hover:border-red-400/40 hover:text-red-300"
            >
              <LogOut className="h-3 w-3" /> {loggingOut ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </div>
      </div>

      <div className="container-lux py-8">
        <nav className="no-scrollbar mb-8 flex gap-1 overflow-x-auto border-b border-gold/15" aria-label="Dashboard sections">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-current={tab === item.id ? "page" : undefined}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
                tab === item.id
                  ? "border-gold text-gold"
                  : "border-transparent text-stone hover:text-ivory",
              )}
            >
              <item.icon className="h-3.5 w-3.5" /> {item.label}
            </button>
          ))}
        </nav>

        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Demo revenue", value: formatPKR(revenue), icon: TrendingUp, note: "All sample orders" },
                { label: "Orders", value: String(orders.length), icon: ShoppingCart, note: `${localIds.size} from this device` },
                { label: "Active products", value: String(inStock), icon: Boxes, note: `${products.length} total pieces` },
                { label: "Low stock", value: String(lowStock.length), icon: TriangleAlert, note: "Fewer than 5 units" },
              ].map((stat) => (
                <div key={stat.label} className="card-lux p-5">
                  <div className="flex items-start justify-between">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-stone">{stat.label}</p>
                    <stat.icon className="h-4 w-4 text-gold" />
                  </div>
                  <p className="mt-3 font-serif text-3xl text-ivory">{stat.value}</p>
                  <p className="mt-1 text-[10px] text-stone/70">{stat.note}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
              <section className="border border-gold/15 bg-ink">
                <div className="flex items-center justify-between border-b border-gold/15 px-5 py-4">
                  <h2 className="font-serif text-xl text-ivory">Recent orders</h2>
                  <button type="button" onClick={() => setTab("orders")} className="text-[9px] uppercase tracking-[0.16em] text-gold hover:text-champagne">
                    View all
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead>
                      <tr className="text-[8px] uppercase tracking-[0.18em] text-stone">
                        <th className="px-5 py-3 font-medium">Order</th>
                        <th className="px-3 py-3 font-medium">Client</th>
                        <th className="px-3 py-3 font-medium">Total</th>
                        <th className="px-5 py-3 text-right font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gold/10">
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id}>
                          <td className="px-5 py-3.5">
                            <p className="text-ivory">{order.id}</p>
                            <p className="text-[9px] text-stone">{formatDate(order.date)}</p>
                          </td>
                          <td className="px-3 py-3.5 text-stone">
                            {order.customer}
                            <span className="block text-[9px] text-stone/60">{order.city}</span>
                          </td>
                          <td className="px-3 py-3.5 text-champagne">{formatPKR(order.total)}</td>
                          <td className="px-5 py-3.5 text-right">
                            <span className={cn("border px-2 py-0.5 text-[8px] uppercase tracking-[0.14em]", STATUS_STYLES[order.status])}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="border border-gold/15 bg-ink p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl text-ivory">Inventory watch</h2>
                  <span className="text-[9px] uppercase tracking-[0.16em] text-stone">{lowStock.length} low</span>
                </div>
                {lowStock.length === 0 ? (
                  <p className="mt-6 text-sm text-stone">All pieces are comfortably stocked.</p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {lowStock.slice(0, 6).map((product) => (
                      <li key={product.id} className="flex items-center gap-3">
                        <div className="relative h-11 w-9 shrink-0 overflow-hidden border border-gold/15 bg-charcoal">
                          <Image src={product.images[0]} alt="" fill sizes="36px" className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs text-ivory">{product.name}</p>
                          <p className="text-[9px] uppercase tracking-[0.12em] text-stone">{product.id.toUpperCase()}</p>
                        </div>
                        <span className="shrink-0 text-[10px] text-amber-200">{product.stock} left</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>

            <section className="border border-gold/15 bg-ink p-5">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-gold" />
                <h2 className="font-serif text-xl text-ivory">Collection mix</h2>
              </div>
              <div className="mt-5 space-y-3">
                {categories.map((category) => {
                  const count = products.filter((p) => p.category === category.slug).length;
                  const percent = Math.round((count / products.length) * 100);
                  return (
                    <div key={category.slug} className="flex items-center gap-3">
                      <span className="w-28 shrink-0 text-[10px] uppercase tracking-[0.12em] text-stone">
                        {category.name.replace(" Jewellery", "")}
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden bg-gold/10">
                        <div className="h-full bg-gradient-to-r from-gold-deep to-champagne" style={{ width: `${percent}%` }} />
                      </div>
                      <span className="w-10 text-right text-[10px] text-stone">{count}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {tab === "orders" && (
          <section className="border border-gold/15 bg-ink">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/15 px-5 py-4">
              <h2 className="font-serif text-xl text-ivory">All orders</h2>
              <p className="text-[9px] uppercase tracking-[0.16em] text-stone">
                {orders.length} orders · sample + local demo
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="text-[8px] uppercase tracking-[0.18em] text-stone">
                    <th className="px-5 py-3 font-medium">Order</th>
                    <th className="px-3 py-3 font-medium">Client</th>
                    <th className="px-3 py-3 font-medium">City</th>
                    <th className="px-3 py-3 font-medium">Items</th>
                    <th className="px-3 py-3 font-medium">Payment</th>
                    <th className="px-3 py-3 font-medium">Total</th>
                    <th className="px-5 py-3 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/10">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gold/[0.02]">
                      <td className="px-5 py-4">
                        <p className="text-ivory">{order.id}</p>
                        <p className="text-[9px] text-stone">{formatDate(order.date)}</p>
                      </td>
                      <td className="px-3 py-4 text-stone">{order.customer}</td>
                      <td className="px-3 py-4 text-stone">{order.city}</td>
                      <td className="px-3 py-4 text-stone">{order.items}</td>
                      <td className="px-3 py-4 text-stone">{order.payment}</td>
                      <td className="px-3 py-4 text-champagne">{formatPKR(order.total)}</td>
                      <td className="px-5 py-4 text-right">
                        <select
                          value={order.status}
                          onChange={(event) => changeStatus(order.id, event.target.value as OrderStatus)}
                          aria-label={`Update status for order ${order.id}`}
                          className="border border-gold/20 bg-ink px-2 py-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory outline-none focus:border-gold"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-gold/10 px-5 py-3 text-[10px] text-stone/60">
              Status changes are held in this session only (and in local storage for orders
              created on this device). No real order system is connected.
            </p>
          </section>
        )}

        {tab === "products" && (
          <section className="border border-gold/15 bg-ink">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/15 px-5 py-4">
              <h2 className="font-serif text-xl text-ivory">Products</h2>
              <div className="flex items-center gap-3">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products…"
                  aria-label="Search products"
                  className="input-lux w-48 py-2 text-xs"
                />
                <span className="text-[9px] uppercase tracking-[0.16em] text-stone">{filteredProducts.length} shown</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="text-[8px] uppercase tracking-[0.18em] text-stone">
                    <th className="px-5 py-3 font-medium">Piece</th>
                    <th className="px-3 py-3 font-medium">Category</th>
                    <th className="px-3 py-3 font-medium">Price</th>
                    <th className="px-3 py-3 font-medium">Stock</th>
                    <th className="px-5 py-3 text-right font-medium">State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/10">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gold/[0.02]">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-10 shrink-0 overflow-hidden border border-gold/15 bg-charcoal">
                            <Image src={product.images[0]} alt="" fill sizes="40px" className="object-cover" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-ivory">{product.name}</p>
                            <p className="text-[9px] uppercase tracking-[0.12em] text-stone">{product.id.toUpperCase()}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-stone capitalize">{product.category}</td>
                      <td className="px-3 py-3 text-champagne">{formatPKR(product.salePrice ?? product.price)}</td>
                      <td className="px-3 py-3 text-stone">{product.stock}</td>
                      <td className="px-5 py-3 text-right">
                        <span
                          className={cn(
                            "border px-2 py-0.5 text-[8px] uppercase tracking-[0.14em]",
                            product.inStock
                              ? "border-emerald-300/30 bg-emerald-300/5 text-emerald-200"
                              : "border-red-300/30 bg-red-300/5 text-red-200",
                          )}
                        >
                          {product.inStock ? "Active" : "Out of stock"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {tab === "categories" && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const items = products.filter((p) => p.category === category.slug);
              const average = items.length
                ? Math.round(items.reduce((sum, p) => sum + (p.salePrice ?? p.price), 0) / items.length)
                : 0;
              return (
                <article key={category.slug} className="card-lux p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.18em] text-gold">{category.tagline}</p>
                      <h3 className="mt-1 font-serif text-2xl text-ivory">{category.name}</h3>
                    </div>
                    <span className="font-serif text-3xl text-gold/25">{items.length}</span>
                  </div>
                  <dl className="mt-4 space-y-2 border-t border-gold/15 pt-4 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-stone">Average price</dt>
                      <dd className="text-ivory">{formatPKR(average)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-stone">Subcategories</dt>
                      <dd className="text-ivory">{category.subcategories.length}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-stone">Out of stock</dt>
                      <dd className="text-ivory">{items.filter((p) => !p.inStock).length}</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/collections/${category.slug}`}
                    className="mt-4 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold hover:text-champagne"
                  >
                    View collection <ExternalLink className="h-3 w-3" />
                  </Link>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-10 border-t border-gold/10 pt-4 text-[10px] text-stone/50">
          Admin dashboard · all metrics and orders are illustrative demo data. No customer,
          payment or inventory system is connected.
        </p>
      </div>
    </div>
  );
}
