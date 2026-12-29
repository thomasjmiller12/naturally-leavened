import Link from "next/link";
import Hero from "@/components/home/Hero";
import NextClass from "@/components/home/NextClass";
import InTheClass from "@/components/home/InTheClass";
import BakeCTA from "@/components/home/BakeCTA";
import ChristmasBakery from "@/components/seasonal/christmas/ChristmasBakery";
import { CHRISTMAS_BAKERY_ENABLED } from "@/lib/christmas";
import { HOME_REVIEW } from "@/lib/reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <NextClass />
      <InTheClass />
      <section className="bg-[#452816] px-6 py-16 text-center text-cream lg:py-24">
        <blockquote className="mx-auto mb-8 max-w-4xl text-balance font-serif text-[clamp(32px,3.45vw,60px)] leading-[1.13] italic tracking-tight">
          &ldquo;{HOME_REVIEW}&rdquo;
        </blockquote>
        <Link href="/reviews" className="text-link text-golden-light hover:text-cream">
          Read student reviews
        </Link>
      </section>
      <BakeCTA />
      {CHRISTMAS_BAKERY_ENABLED && <ChristmasBakery variant="corner" />}
    </>
  );
}
