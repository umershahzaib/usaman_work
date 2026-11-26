import Link from "next/link";
import { ArrowRight, Gem } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-lux flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/25 text-gold">
        <Gem className="h-6 w-6" />
      </span>
      <p className="eyebrow mt-6">404 · Not found</p>
      <h1 className="display mt-4 text-5xl text-ivory sm:text-6xl">This piece is missing.</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
        The page you were looking for may have moved or never existed. Let us guide you
        back to the collection.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-gold">Return home</Link>
        <Link href="/shop" className="btn-outline">
          Shop all pieces <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
