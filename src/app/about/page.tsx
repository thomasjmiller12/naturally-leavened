import Image from "next/image";
import Link from "next/link";
import { PHOTOS } from "@/lib/class-photos";
import FlourToLoaf from "@/components/home/FlourToLoaf";

export const metadata = { title: "About Haylee | Naturally Leavened" };

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid w-[var(--sheet)] max-w-6xl items-center justify-between gap-y-12 pt-32 pb-16 md:grid-cols-[45%_47%] lg:pt-44 lg:pb-28">
        <div className="relative mx-auto max-w-lg pr-[19%] pb-[14%] max-md:order-last">
          <div className="print taped relative -rotate-4">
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
            className="print absolute bottom-0 right-0 w-[69%] rotate-5 motion-safe:transition-transform motion-safe:hover:rotate-2"
          >
            <Image
              src={PHOTOS.table.src}
              alt={PHOTOS.table.alt}
              width={1024}
              height={772}
              sizes="(min-width: 768px) 29vw, 60vw"
            />
            <span className="block pt-1 text-center font-hand text-xl lg:text-3xl">
              My kitchen table
            </span>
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
            That&rsquo;s how Naturally Leavened started. Now I teach small classes at my kitchen table in
            Castro Valley. We&rsquo;ll feel the dough change as we fold it and talk through what&rsquo;s
            happening inside your loaf.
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
