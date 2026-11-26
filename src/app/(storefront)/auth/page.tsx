import type { Metadata } from "next";
import Image from "next/image";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your AURELIA account.",
  robots: { index: false, follow: true },
};

export default function AuthPage() {
  return (
    <div className="container-lux py-12 lg:py-20">
      <div className="grid overflow-hidden border border-gold/20 lg:grid-cols-2">
        <div className="relative hidden min-h-[560px] lg:block">
          <Image
            src="/images/hero.svg"
            alt="AURELIA fine jewellery"
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-10">
            <p className="eyebrow">The private client</p>
            <p className="mt-3 max-w-xs font-serif text-3xl leading-snug text-ivory">
              Your pieces, your history, kept beautifully together.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center bg-ink px-6 py-12 sm:px-12 lg:py-16">
          <AuthForm />
        </div>
      </div>
    </div>
  );
}
