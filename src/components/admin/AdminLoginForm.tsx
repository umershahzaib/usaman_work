"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(credentials?: { email: string; password: string }) {
    setError(null);
    const payload = credentials ?? { email: email.trim(), password };
    if (!payload.email || !payload.password) {
      setError("Please enter both email and password.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error ?? "Unable to sign in.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error — please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md border border-gold/20 bg-ink p-7 sm:p-9">
        <Link href="/" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-stone hover:text-gold">
          <ArrowLeft className="h-3 w-3" /> Back to store
        </Link>

        <div className="mt-6 flex flex-col items-center text-center">
          <Wordmark tagline />
          <p className="eyebrow mt-6">Atelier access</p>
          <h1 className="mt-2 font-serif text-3xl text-ivory">Admin sign in</h1>
          <p className="mt-2 text-xs leading-relaxed text-stone">
            {configured
              ? "Enter the credentials configured in your environment."
              : "No admin credentials are configured. You may open the clearly-labelled demo dashboard below."}
          </p>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
          className="mt-7 space-y-4"
        >
          <div>
            <label htmlFor="admin-email" className="label-lux">Email</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="input-lux pl-11"
                placeholder="admin@aurelia.pk"
              />
            </div>
          </div>
          <div>
            <label htmlFor="admin-password" className="label-lux">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="input-lux pl-11"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="border border-red-400/30 bg-red-400/5 px-3 py-2 text-[11px] text-red-300">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-gold w-full">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {!configured && (
          <button
            type="button"
            onClick={() => void submit({ email: "demo@aurelia.pk", password: "demo-access" })}
            disabled={loading}
            className="btn-outline mt-3 w-full"
          >
            <KeyRound className="h-3.5 w-3.5" /> Enter demo dashboard
          </button>
        )}

        <p className="mt-5 flex items-start gap-2 text-[10px] leading-relaxed text-stone/70">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
          {configured
            ? "Credentials are verified server-side and a secure HTTP-only session cookie is issued."
            : "Demo access grants no real privileges. Configure ADMIN_EMAIL and ADMIN_PASSWORD to enable real login."}
        </p>
      </div>
    </div>
  );
}
