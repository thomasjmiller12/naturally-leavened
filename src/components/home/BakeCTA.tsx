import Link from "next/link";
import FirstLoaves from "@/components/classes/FirstLoaves";

export default function BakeCTA() {
  return (
    <section id="book" className="mx-auto w-[var(--sheet)] max-w-6xl scroll-mt-20 py-16 md:py-28">
      <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-serif text-[clamp(42px,4.4vw,82px)] leading-tight tracking-tight">
          Their first <em className="script">loaves</em>
        </h2>
        <Link className="text-link" href="/first-loaf">
          Visit the loaf gallery
        </Link>
      </div>
      <FirstLoaves compact />
      <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
        <Link className="book-link" href="/classes">
          Book a class
        </Link>
        <Link className="text-link" href="/classes#private-groups">
          Ask about a private class
        </Link>
      </div>
    </section>
  );
}
