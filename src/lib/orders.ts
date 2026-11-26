import type { Order, OrderStatus } from "@/types";

export const ORDERS_KEY = "aurelia-orders";

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  if (typeof window === "undefined") return;
  try {
    const orders = loadOrders();
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...orders].slice(0, 25)));
  } catch {
    // storage unavailable — the demo confirmation still renders in-session
  }
}

export function updateOrderStatus(id: string, status: OrderStatus): void {
  if (typeof window === "undefined") return;
  try {
    const orders = loadOrders().map((order) =>
      order.id === id ? { ...order, status } : order,
    );
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // ignore
  }
}
