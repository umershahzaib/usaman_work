import type { Metadata } from "next";
import { AccountView } from "@/components/account/AccountView";

export const metadata: Metadata = {
  title: "Your Account",
  description: "Your AURELIA profile and demo order history.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <div className="container-lux py-12 lg:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="eyebrow">Private client</p>
        <h1 className="display mt-4 text-4xl text-ivory sm:text-5xl">Your account</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          Profile, saved pieces and order history — all kept together.
        </p>
      </header>
      <AccountView />
    </div>
  );
}
