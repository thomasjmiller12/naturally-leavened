import Image from "next/image";
import Link from "next/link";
import { PHOTOS } from "@/lib/class-photos";
import FlourToLoaf from "@/components/home/FlourToLoaf";

export const metadata = { title: "About Haylee | Naturally Leavened" };

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid w-[var(--sheet)] max-w-6xl items-center justify-between gap-y-12 pt-32 pb-16 md:grid-cols-[45%_47%] lg:pt-44 lg:pb-28">
        <div className="relative mx-auto max-w-lg max-md:order-last max-md:w-full md:pr-[19%] md:pb-[14%]">
          <div className="print taped relative -rotate-4 max-md:w-[84%]">
            <Image
              src="/images/haylee-portrait.jpg"
              alt="Haylee by the water"
              width={480}
              height={640}
              sizes="(min-width: 768px) 36vw, 70vw"
              loading="eager"
            />
          </div>
          <Link
            href="/gallery"
            aria-label="See class photos"
            className="print block w-[69%] rotate-5 max-md:mt-[7%] max-md:ml-auto md:absolute md:bottom-0 md:right-0 motion-safe:transition-transform motion-safe:hover:rotate-2"
          >
            <Image
              src={PHOTOS.table.src}
              alt={PHOTOS.table.alt}
              width={1024}
              height={772}
              sizes="(min-width: 768px) 29vw, 60vw"
            />
          </Link>
        </div>
        <div className="space-y-6 text-brown-medium leading-relaxed lg:text-lg">
          <h1 className="page-title text-brown-dark">
            Meet <em className="script">Haylee</em>
          </h1>
          <p>
            I spent a couple of years developing products in a food science lab. I&rsquo;m the kind of
            person who reads ingredient labels for fun and gets genuinely excited about the Maillard
            reaction.
          </p>
          <p>
            Then a friend gave me a jar of sourdough starter. I started baking every weekend, then every
            other day. Friends and neighbors asked for bread, and eventually they wanted to learn how to
            make it.
          </p>
          <p>
            That&rsquo;s how Naturally Leavened started. Now I teach small classes in Castro Valley.
            We&rsquo;ll feel the dough change as we fold it and talk through what&rsquo;s happening
            inside your loaf.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Link className="book-link" href="/classes">
              See class dates
            </Link>
            <Link className="text-link" href="/contact">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
      <FlourToLoaf />
    </>
  );
}
