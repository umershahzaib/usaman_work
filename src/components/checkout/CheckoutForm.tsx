"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Tag,
  Truck,
  X,
} from "lucide-react";
import type {
  DeliveryOption,
  Order,
  PaymentMethod,
  ShippingAddress,
} from "@/types";
import { cartSubtotal, deliveryChargeFor, promoDiscount, useCart } from "@/store/cart";
import { useMounted } from "@/hooks/useMounted";
import { saveOrder } from "@/lib/orders";
import {
  DELIVERY_CHARGES,
  FREE_DELIVERY_THRESHOLD,
  PAKISTAN_PROVINCES,
  PROVINCE_CITIES,
  PROMO_CODE,
  cn,
  formatPKR,
  isValidEmail,
  isValidPKPhone,
  makeOrderId,
} from "@/lib/utils";

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethod;
  label: string;
  hint: string;
  icon: typeof Banknote;
}> = [
  { id: "cod", label: "Cash on Delivery", hint: "Pay in cash when your order arrives", icon: Banknote },
  { id: "bank-transfer", label: "Bank Transfer", hint: "Account details shared after confirmation", icon: Building2 },
  { id: "easypaisa", label: "Easypaisa", hint: "Pay from your Easypaisa mobile wallet", icon: Smartphone },
  { id: "jazzcash", label: "JazzCash", hint: "Pay from your JazzCash mobile wallet", icon: Smartphone },
  { id: "online", label: "Card / Online", hint: "Demo card gateway — no charge", icon: CreditCard },
];

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cod: "Cash on Delivery",
  "bank-transfer": "Bank Transfer",
  easypaisa: "Easypaisa",
  jazzcash: "JazzCash",
  online: "Card / Online",
};

const EMPTY_ADDRESS: ShippingAddress = {
  fullName: "",
  phone: "",
  email: "",
  province: "",
  city: "",
  area: "",
  address: "",
  postalCode: "",
};

type Errors = Partial<Record<keyof ShippingAddress, string>>;

export function CheckoutForm() {
  const mounted = useMounted();
  const items = useCart((s) => s.items);
  const clearCart = useCart((s) => s.clear);

  const [address, setAddress] = useState<ShippingAddress>(EMPTY_ADDRESS);
  const [errors, setErrors] = useState<Errors>({});
  const [delivery, setDelivery] = useState<DeliveryOption>("standard");
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [promoInput, setPromoInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  const subtotal = cartSubtotal(items);
  const shipping = deliveryChargeFor(items, delivery);
  const discount = appliedCode ? promoDiscount(subtotal, appliedCode) : 0;
  const total = Math.max(0, subtotal + shipping - discount);

  const cities = useMemo(
    () => (address.province ? PROVINCE_CITIES[address.province] ?? [] : []),
    [address.province],
  );

  function setField<K extends keyof ShippingAddress>(key: K, value: string) {
    setAddress((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (address.fullName.trim().length < 3) next.fullName = "Please enter your full name.";
    if (!isValidPKPhone(address.phone))
      next.phone = "Enter a valid Pakistani mobile number (03XXXXXXXXX).";
    if (!isValidEmail(address.email)) next.email = "Enter a valid email address.";
    if (!address.province) next.province = "Select your province.";
    if (!address.city.trim()) next.city = "Enter your city.";
    if (!address.area.trim()) next.area = "Enter your area or town.";
    if (address.address.trim().length < 10)
      next.address = "Enter a complete street address (house, street, landmark).";
    if (address.postalCode && !/^\d{4,6}$/.test(address.postalCode.trim()))
      next.postalCode = "Postal code should be 4–6 digits.";
    return next;
  }

  function applyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError("Enter a promo code.");
      return;
    }
    if (code === PROMO_CODE) {
      setAppliedCode(code);
      setPromoError(null);
      setPromoInput("");
    } else {
      setPromoError(`“${code}” is not a valid code. Try ${PROMO_CODE}.`);
    }
  }

  function placeOrder(event: React.FormEvent) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById("checkout-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setPlacing(true);
    const snapshot = items;
    window.setTimeout(() => {
      const created: Order = {
        id: makeOrderId(),
        createdAt: new Date().toISOString(),
        items: snapshot,
        address,
        paymentMethod: payment,
        delivery,
        subtotal,
        deliveryCharges: shipping,
        discount,
        total,
        status: "confirmed",
        demo: true,
      };
      saveOrder(created);
      clearCart();
      setOrder(created);
      setPlacing(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  }

  if (!mounted) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="skeleton h-[560px] w-full" />
        <div className="skeleton h-96 w-full" />
      </div>
    );
  }

  if (order) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="border border-gold/25 bg-ink p-6 sm:p-10">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-gold/10 text-gold">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <p className="eyebrow mt-6">Demo order confirmed</p>
          <h2 className="mt-2 font-serif text-4xl text-ivory">Thank you, {order.address.fullName.split(" ")[0]}.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
            Your order <span className="text-gold">{order.id}</span> has been recorded on this
            device. This is a demonstration storefront — no payment was taken and no order
            will be fulfilled.
          </p>

          <dl className="mt-8 grid gap-4 border-y border-gold/15 py-6 sm:grid-cols-3">
            <div>
              <dt className="text-[9px] uppercase tracking-[0.2em] text-stone">Total</dt>
              <dd className="mt-1 font-serif text-2xl text-champagne">{formatPKR(order.total)}</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.2em] text-stone">Payment</dt>
              <dd className="mt-1 text-sm text-ivory">{PAYMENT_LABELS[order.paymentMethod]}</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.2em] text-stone">Delivery</dt>
              <dd className="mt-1 text-sm text-ivory">
                {order.delivery === "express" ? "Express · 1–2 days" : "Standard · 3–5 days"}
              </dd>
            </div>
          </dl>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow mb-3">Shipping to</p>
              <p className="text-sm leading-relaxed text-stone">
                {order.address.fullName}
                <br />
                {order.address.address}
                <br />
                {order.address.area}, {order.address.city}
                <br />
                {order.address.province} {order.address.postalCode}
                <br />
                {order.address.phone}
              </p>
            </div>
            <div>
              <p className="eyebrow mb-3">Pieces</p>
              <ul className="space-y-2 text-sm text-stone">
                {order.items.map((item) => (
                  <li key={`${item.productId}-${item.size ?? ""}`} className="flex justify-between gap-3">
                    <span className="truncate">
                      {item.name} × {item.qty}
                    </span>
                    <span className="shrink-0 text-ivory">{formatPKR(item.price * item.qty)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-gold">Continue shopping</Link>
            <Link href="/account" className="btn-outline">View your account</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl border border-dashed border-gold/20 px-6 py-16 text-center">
        <h2 className="font-serif text-3xl text-ivory">Nothing to check out</h2>
        <p className="mt-3 text-sm text-stone">
          Your bag is empty. Add a piece before proceeding to checkout.
        </p>
        <Link href="/shop" className="btn-gold mt-8">Explore the collection</Link>
      </div>
    );
  }

  return (
    <form id="checkout-form" onSubmit={placeOrder} noValidate className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
      <div className="space-y-8">
        <section className="border border-gold/20 bg-ink p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 font-serif text-sm text-gold">1</span>
            <h2 className="font-serif text-2xl text-ivory">Delivery details</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="label-lux">Full name</label>
              <input
                id="fullName"
                autoComplete="name"
                value={address.fullName}
                onChange={(e) => setField("fullName", e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                className="input-lux"
                placeholder="e.g. Ayesha Khan"
              />
              {errors.fullName && <p id="fullName-error" className="mt-1.5 text-[11px] text-red-300">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="label-lux">Mobile number</label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={address.phone}
                onChange={(e) => setField("phone", e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className="input-lux"
                placeholder="03XX XXXXXXX"
              />
              {errors.phone && <p id="phone-error" className="mt-1.5 text-[11px] text-red-300">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="email" className="label-lux">Email address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={address.email}
                onChange={(e) => setField("email", e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="input-lux"
                placeholder="you@example.com"
              />
              {errors.email && <p id="email-error" className="mt-1.5 text-[11px] text-red-300">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="province" className="label-lux">Province / territory</label>
              <select
                id="province"
                value={address.province}
                onChange={(e) => {
                  setField("province", e.target.value);
                  setField("city", "");
                }}
                aria-invalid={Boolean(errors.province)}
                className="input-lux"
              >
                <option value="">Select province</option>
                {PAKISTAN_PROVINCES.map((province) => (
                  <option key={province} value={province}>{province}</option>
                ))}
              </select>
              {errors.province && <p className="mt-1.5 text-[11px] text-red-300">{errors.province}</p>}
            </div>

            <div>
              <label htmlFor="city" className="label-lux">City</label>
              <input
                id="city"
                list="city-options"
                autoComplete="address-level2"
                value={address.city}
                onChange={(e) => setField("city", e.target.value)}
                aria-invalid={Boolean(errors.city)}
                className="input-lux"
                placeholder="e.g. Lahore"
              />
              <datalist id="city-options">
                {cities.map((city) => <option key={city} value={city} />)}
              </datalist>
              {errors.city && <p className="mt-1.5 text-[11px] text-red-300">{errors.city}</p>}
            </div>

            <div>
              <label htmlFor="area" className="label-lux">Area / town</label>
              <input
                id="area"
                value={address.area}
                onChange={(e) => setField("area", e.target.value)}
                aria-invalid={Boolean(errors.area)}
                className="input-lux"
                placeholder="e.g. Gulberg III"
              />
              {errors.area && <p className="mt-1.5 text-[11px] text-red-300">{errors.area}</p>}
            </div>

            <div>
              <label htmlFor="postalCode" className="label-lux">Postal code <span className="text-stone/60">(optional)</span></label>
              <input
                id="postalCode"
                inputMode="numeric"
                autoComplete="postal-code"
                value={address.postalCode}
                onChange={(e) => setField("postalCode", e.target.value)}
                aria-invalid={Boolean(errors.postalCode)}
                className="input-lux"
                placeholder="54000"
              />
              {errors.postalCode && <p className="mt-1.5 text-[11px] text-red-300">{errors.postalCode}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="address" className="label-lux">Street address</label>
              <textarea
                id="address"
                rows={3}
                autoComplete="street-address"
                value={address.address}
                onChange={(e) => setField("address", e.target.value)}
                aria-invalid={Boolean(errors.address)}
                className="input-lux resize-none"
                placeholder="House / flat, street, nearest landmark"
              />
              {errors.address && <p className="mt-1.5 text-[11px] text-red-300">{errors.address}</p>}
            </div>
          </div>
        </section>

        <section className="border border-gold/20 bg-ink p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 font-serif text-sm text-gold">2</span>
            <h2 className="font-serif text-2xl text-ivory">Delivery method</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                { id: "standard", title: "Standard", days: "3–5 working days", price: subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGES.standard },
                { id: "express", title: "Express", days: "1–2 working days", price: DELIVERY_CHARGES.express },
              ] as Array<{ id: DeliveryOption; title: string; days: string; price: number }>
            ).map((option) => (
              <label
                key={option.id}
                className={cn(
                  "flex cursor-pointer items-start gap-3 border p-4 transition-colors",
                  delivery === option.id ? "border-gold bg-gold/5" : "border-gold/20 hover:border-gold/50",
                )}
              >
                <input
                  type="radio"
                  name="delivery"
                  checked={delivery === option.id}
                  onChange={() => setDelivery(option.id)}
                  className="mt-1 accent-[#c9a86a]"
                />
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-sm text-ivory">{option.title}</span>
                    <span className="text-sm text-champagne">
                      {option.price === 0 ? "Free" : formatPKR(option.price)}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[11px] text-stone">{option.days}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-[10px] text-stone">
            Free standard delivery on orders over {formatPKR(FREE_DELIVERY_THRESHOLD)}.
          </p>
        </section>

        <section className="border border-gold/20 bg-ink p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 font-serif text-sm text-gold">3</span>
            <h2 className="font-serif text-2xl text-ivory">Payment</h2>
          </div>
          <div className="space-y-2.5">
            {PAYMENT_OPTIONS.map((option) => (
              <label
                key={option.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 border p-4 transition-colors",
                  payment === option.id ? "border-gold bg-gold/5" : "border-gold/20 hover:border-gold/50",
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={payment === option.id}
                  onChange={() => setPayment(option.id)}
                  className="accent-[#c9a86a]"
                />
                <option.icon className="h-4 w-4 shrink-0 text-gold" />
                <span className="flex-1">
                  <span className="block text-sm text-ivory">{option.label}</span>
                  <span className="block text-[11px] text-stone">{option.hint}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="mt-4 flex items-start gap-2 text-[10px] leading-relaxed text-stone">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
            Demo checkout — no card details are collected, no payment is processed and no
            order is fulfilled.
          </p>
        </section>
      </div>

      <aside className="h-fit border border-gold/25 bg-ink p-6 lg:sticky lg:top-28">
        <h2 className="font-serif text-2xl text-ivory">Order summary</h2>

        <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
          {items.map((item) => (
            <li key={`${item.productId}-${item.size ?? ""}`} className="flex gap-3">
              <div className="relative h-16 w-12 shrink-0 overflow-hidden border border-gold/15 bg-charcoal">
                <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-gold text-[9px] font-bold text-noir">
                  {item.qty}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-ivory">{item.name}</p>
                <p className="text-[10px] uppercase tracking-[0.14em] text-stone">
                  {item.size ? `Size ${item.size} · ` : ""}{formatPKR(item.price)}
                </p>
              </div>
              <p className="shrink-0 text-sm text-ivory">{formatPKR(item.price * item.qty)}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-gold/15 pt-5">
          <label htmlFor="promo" className="label-lux">Promo code</label>
          <div className="flex gap-2">
            <input
              id="promo"
              value={promoInput}
              onChange={(e) => {
                setPromoInput(e.target.value);
                setPromoError(null);
              }}
              placeholder="AURELIA10"
              className="input-lux flex-1 uppercase"
              aria-invalid={Boolean(promoError)}
            />
            <button type="button" onClick={applyPromo} className="btn-outline !px-4">
              Apply
            </button>
          </div>
          {promoError && <p className="mt-2 text-[11px] text-red-300">{promoError}</p>}
          {appliedCode && (
            <div className="mt-2 flex items-center justify-between border border-gold/30 bg-gold/5 px-3 py-2">
              <span className="inline-flex items-center gap-2 text-[11px] text-gold">
                <Tag className="h-3.5 w-3.5" /> {appliedCode} applied
              </span>
              <button
                type="button"
                onClick={() => setAppliedCode(null)}
                className="text-stone hover:text-red-300"
                aria-label="Remove promo code"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <dl className="mt-5 space-y-2.5 border-t border-gold/15 pt-5 text-sm">
          <div className="flex justify-between">
            <dt className="text-stone">Subtotal</dt>
            <dd className="text-ivory">{formatPKR(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone">Delivery</dt>
            <dd className="text-ivory">{shipping === 0 ? "Free" : formatPKR(shipping)}</dd>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-gold">
              <dt>Discount ({PROMO_CODE})</dt>
              <dd>−{formatPKR(discount)}</dd>
            </div>
          )}
          <div className="flex items-baseline justify-between border-t border-gold/15 pt-3">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-stone">Total</dt>
            <dd className="font-serif text-3xl text-champagne">{formatPKR(total)}</dd>
          </div>
        </dl>

        <button type="submit" disabled={placing} className="btn-gold mt-6 w-full">
          {placing ? "Placing demo order…" : `Place order · ${formatPKR(total)}`}
        </button>

        <div className="mt-4 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.16em] text-stone/70">
          <ShieldCheck className="h-3.5 w-3.5 text-gold" /> Demo checkout · no payment taken
        </div>

        <div className="mt-5 grid gap-2 border-t border-gold/15 pt-5 text-[11px] text-stone">
          <span className="inline-flex items-center gap-2">
            <Truck className="h-3.5 w-3.5 text-gold" /> Insured, tracked delivery
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold" /> Nationwide coverage
          </span>
          <span className="inline-flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-gold" /> 14-day returns
          </span>
        </div>
      </aside>
    </form>
  );
}
