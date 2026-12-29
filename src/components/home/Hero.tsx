import Image from "next/image";
import Link from "next/link";
import { ClassPrice, HolidayTag } from "@/components/seasonal/Holiday";
import { HOLIDAY_OFFER_ENABLED } from "@/lib/holiday";
import { CHRISTMAS_BAKERY_ENABLED } from "@/lib/christmas";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto grid md:grid-cols-[1.1fr_1fr] items-center gap-10 md:gap-6 px-6 lg:px-8 pt-28 lg:pt-32 pb-12 md:pb-20 md:min-h-[95svh]">
      <div className={CHRISTMAS_BAKERY_ENABLED ? "lg:pb-48" : ""}>
        <h1 className="font-serif text-[clamp(2rem,11vw,4.5rem)] md:text-[clamp(2.8rem,5.7vw,4.75rem)] leading-[1.05] tracking-[-0.035em] text-brown-dark">
          Bake your first
          <br />
          sourdough loaf.
        </h1>
        <p className="text-base lg:text-lg leading-relaxed text-brown-medium mt-6 max-w-lg md:pr-6 text-pretty">
          I&rsquo;m{" "}
          <Link href="/about" className="underline decoration-golden underline-offset-4">
            Haylee
          </Link>
          , a food scientist and baker in Castro Valley, CA. In three hours together, you&rsquo;ll
          learn to read your starter and shape a loaf to bake at home.
        </p>
        <div className="flex items-center flex-wrap gap-x-4 sm:gap-x-6 gap-y-4 mt-8">
          <Link
            href="/classes"
            className="bg-olive text-warm-white font-semibold px-5 sm:px-7 py-3.5 rounded-full hover:bg-brown-dark transition-colors"
          >
            Book a class
          </Link>
          <a
            href="#learn"
            className="text-sm font-semibold text-brown-medium underline decoration-golden underline-offset-4 hover:decoration-brown-medium"
          >
            What you&rsquo;ll learn
          </a>
        </div>
        <p className="mt-5 text-sm text-olive">
          <ClassPrice /> in groups of 2–4
        </p>
        {HOLIDAY_OFFER_ENABLED && (
          <p className="mt-3 text-xs text-brown-medium">
            No code needed. Discount applied on baking day.
          </p>
        )}
      </div>

      <div className="relative w-[90%] max-w-lg ml-auto mr-[2%] mb-6">
        <div className="relative aspect-[5/6] rounded-t-full rounded-b-xl overflow-hidden">
          <Image
            src="/images/class-1.jpg"
            alt="A golden sourdough loaf with a wheat stalk scored into the crust"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 85vw, (max-width: 1200px) 40vw, 512px"
            preload
          />
        </div>
        <HolidayTag />
        <Link
          href="/gallery"
          className="print taped absolute -bottom-[5%] -left-[10%] w-[50%] -rotate-6 motion-safe:hover:-rotate-3 motion-safe:focus-visible:-rotate-3 motion-safe:transition-transform"
        >
          <Image
            src="/images/students/class-table.webp"
            alt="Haylee and her students holding up bowls of dough"
            loading="eager"
            width={1920}
            height={1265}
            sizes="(max-width: 768px) 46vw, 280px"
          />
          <span className="block pt-1 text-center text-olive font-hand text-xl lg:text-3xl leading-tight">
            Inside the class
          </span>
        </Link>
      </div>
    </section>
  );
}
