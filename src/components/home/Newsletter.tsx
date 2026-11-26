"use client";

import { useState } from "react";
import { Check, Mail } from "lucide-react";
import { isValidEmail } from "@/lib/utils";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function subscribe(event: React.FormEvent) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  }

  return (
    <section id="newsletter" className="container-lux py-20 lg:py-24">
      <div className="relative overflow-hidden border border-gold/25 bg-gradient-to-br from-charcoal via-ink to-noir px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
        />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">The private list</p>
            <h2 className="display mt-4 text-4xl text-ivory sm:text-5xl">
              First to know,
              <span className="italic gold-text"> always.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
              New collections, private previews and atelier notes — delivered quietly,
              never often.
            </p>
          </div>

          <form onSubmit={subscribe} noValidate className="w-full">
            <label htmlFor="newsletter-email" className="label-lux">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  aria-invalid={status === "error"}
                  aria-describedby="newsletter-note"
                  className="input-lux pl-11"
                />
              </div>
              <button type="submit" className="btn-gold shrink-0">
                {status === "done" ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Subscribed
                  </>
                ) : (
                  "Subscribe"
                )}
              </button>
            </div>
            <p
              id="newsletter-note"
              aria-live="polite"
              className={
                status === "error"
                  ? "mt-2 text-[11px] text-red-300"
                  : "mt-2 text-[10px] text-stone/70"
              }
            >
              {status === "error"
                ? "Please enter a valid email address."
                : status === "done"
                  ? "You're on the list — demo subscription only."
                  : "Demo signup. No emails will be sent. Unsubscribe anytime."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
