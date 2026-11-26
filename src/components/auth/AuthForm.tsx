"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, User } from "lucide-react";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/hooks/useMounted";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { isValidEmail } from "@/lib/utils";

type Mode = "signin" | "signup";

export function AuthForm() {
  const router = useRouter();
  const mounted = useMounted();
  const user = useAuth((s) => s.user);
  const signIn = useAuth((s) => s.signIn);

  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mounted && user) router.replace("/account");
  }, [mounted, user, router]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (mode === "signup" && name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    const localPart = email.split("@")[0].replace(/[._-]+/g, " ").trim();
    const displayName =
      name.trim() ||
      localPart.replace(/\b[a-z]/g, (char) => char.toUpperCase()) ||
      "Client";

    try {
      if (isSupabaseConfigured) {
        const supabase = getSupabase();
        if (!supabase) throw new Error("Supabase client unavailable.");
        const result =
          mode === "signin"
            ? await supabase.auth.signInWithPassword({ email, password })
            : await supabase.auth.signUp({
                email,
                password,
                options: { data: { full_name: displayName } },
              });
        if (result.error) {
          setError(result.error.message);
          return;
        }
        signIn({
          name:
            (result.data.user?.user_metadata?.full_name as string | undefined) ??
            displayName,
          email,
          demo: false,
        });
        router.push("/account");
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 500));
        signIn({ name: displayName, email, demo: true });
        router.push("/account");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 flex border-b border-gold/20" role="tablist" aria-label="Authentication mode">
        {(
          [
            { id: "signin", label: "Sign in" },
            { id: "signup", label: "Create account" },
          ] as Array<{ id: Mode; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => {
              setMode(tab.id);
              setError(null);
            }}
            className={
              mode === tab.id
                ? "border-b-2 border-gold px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold"
                : "border-b-2 border-transparent px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone hover:text-ivory"
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      <h1 className="font-serif text-3xl text-ivory sm:text-4xl">
        {mode === "signin" ? "Welcome back" : "Join the house"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-stone">
        {mode === "signin"
          ? "Sign in to view your account and demo order history."
          : "Create an account to keep your details and orders together."}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
        {mode === "signup" && (
          <div>
            <label htmlFor="name" className="label-lux">Full name</label>
            <div className="relative">
              <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
              <input
                id="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-lux pl-11"
                placeholder="Ayesha Khan"
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="label-lux">Email address</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-lux pl-11"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="auth-password" className="label-lux">Password</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
            <input
              id="auth-password"
              type={showPassword ? "text" : "password"}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-lux px-11"
              placeholder="At least 6 characters"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-stone hover:text-gold"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="border border-red-400/30 bg-red-400/5 px-3 py-2 text-[11px] text-red-300">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-gold w-full">
          {loading
            ? "Please wait…"
            : mode === "signin"
              ? "Sign in"
              : "Create account"}
        </button>
      </form>

      <p className="mt-5 flex items-start gap-2 text-[10px] leading-relaxed text-stone/70">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
        {isSupabaseConfigured
          ? "Secured by Supabase Auth. Your session is stored in the browser."
          : "Demo mode — credentials are stored locally in your browser only. No real account is created and no email is sent."}
      </p>

      <p className="mt-6 text-center text-[11px] text-stone">
        <Link href="/" className="text-gold hover:text-champagne">← Back to the boutique</Link>
      </p>
    </div>
  );
}
