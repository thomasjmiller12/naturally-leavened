import Image from "next/image";
import Link from "next/link";

export default function InTheClass() {
  return (
    <section
      id="learn"
      className="mx-auto grid w-[var(--sheet)] scroll-mt-20 items-center justify-between gap-y-12 py-16 md:grid-cols-[49%_42%] md:py-[9vw]"
    >
      <Link
        href="/first-loaf"
        className="group relative mx-auto block w-full max-w-lg pr-[31%] pb-[7%]"
        aria-label="See students’ first loaves"
      >
        <span className="print relative block -rotate-4 pb-5 motion-safe:transition-transform motion-safe:group-hover:-rotate-6">
          <Image
            src="/images/hero-boule.jpg"
            alt="A round sourdough loaf with a deep golden crust"
            width={1440}
            height={1920}
            sizes="(min-width: 768px) 30vw, 65vw"
          />
        </span>
        <span className="print absolute bottom-0 right-0 block w-[47%] rotate-6 pb-5 motion-safe:transition-transform motion-safe:group-hover:rotate-9">
          <Image
            src="/images/classic-crumb.jpg"
            alt="Two slices showing the open crumb of a sourdough loaf"
            width={1440}
            height={1920}
            sizes="(min-width: 768px) 20vw, 43vw"
          />
        </span>
      </Link>
      <div className="space-y-6 leading-relaxed text-brown-medium lg:text-lg">
        <h2 className="font-serif text-[clamp(40px,4.4vw,84px)] leading-tight tracking-tight text-brown-dark">
          In Haylee&rsquo;s <em className="script">kitchen</em>
        </h2>
        <p>
          I&rsquo;m Haylee, a food scientist and baker. We&rsquo;ll look for the bubbles that tell you
          your starter is ready, then mix a batch and feel how the dough changes with each fold.
        </p>
        <p>
          We&rsquo;ll share fresh bread before you go. You&rsquo;ll take home a live starter, a recipe
          card with feeding instructions, and the loaf you shaped, ready to bake.
        </p>
        <div className="flex flex-wrap gap-6">
          <Link className="text-link" href="/about">
            Meet Haylee
          </Link>
          <Link className="text-link" href="/gallery">
            See class photos
          </Link>
        </div>
      </div>
    </section>
  );
}
