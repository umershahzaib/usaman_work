export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Format PKR with thousands grouping: Rs. 425,000 */
export function formatPKR(amount: number): string {
  const n = Math.round(Math.max(0, amount));
  return "Rs. " + n.toLocaleString("en-US");
}

export function discountPercent(price: number, salePrice?: number): number | null {
  if (!salePrice || salePrice >= price) return null;
  return Math.round(((price - salePrice) / price) * 100);
}

export function effectivePrice(price: number, salePrice?: number): number {
  return salePrice && salePrice < price ? salePrice : price;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Validates Pakistani mobile numbers: 03XXXXXXXXX or +923XXXXXXXXX */
export function isValidPKPhone(raw: string): boolean {
  const normalized = raw.replace(/[\s-]/g, "");
  return /^(?:\+92|0)3\d{9}$/.test(normalized);
}

export function normalizePKPhone(raw: string): string {
  const n = raw.replace(/[\s-]/g, "");
  if (n.startsWith("+92")) return "0" + n.slice(3);
  return n;
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

export const PAKISTAN_PROVINCES = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Gilgit-Baltistan",
  "Azad Jammu & Kashmir",
  "Islamabad Capital Territory",
] as const;

export const PROVINCE_CITIES: Record<string, string[]> = {
  Punjab: ["Lahore", "Faisalabad", "Multan", "Rawalpindi", "Gujranwala", "Sialkot", "Bahawalpur"],
  Sindh: ["Karachi", "Hyderabad", "Sukkur", "Larkana", "Nawabshah"],
  "Khyber Pakhtunkhwa": ["Peshawar", "Abbottabad", "Mardan", "Swat", "Kohat"],
  Balochistan: ["Quetta", "Gwadar", "Turbat", "Khuzdar"],
  "Gilgit-Baltistan": ["Gilgit", "Skardu", "Hunza"],
  "Azad Jammu & Kashmir": ["Muzaffarabad", "Mirpur", "Rawalakot"],
  "Islamabad Capital Territory": ["Islamabad"],
};

export const DELIVERY_CHARGES: Record<"standard" | "express", number> = {
  standard: 250,
  express: 650,
};

/** Free standard delivery over this amount (demo threshold) */
export const FREE_DELIVERY_THRESHOLD = 25000;

export const PROMO_CODE = "AURELIA10";
export const PROMO_RATE = 0.1;

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function makeOrderId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `AUR-${stamp}${rand}`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
