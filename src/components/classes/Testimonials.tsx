import Image from "next/image";
import { REVIEWS } from "@/lib/reviews";

export default function Testimonials() {
  const [featured, ...others] = REVIEWS;
  if (!featured) return null;

  return (
    <>
      <div className="grid md:grid-cols-[1fr_2fr] items-center gap-8 lg:gap-14 my-12 md:my-16">
        <div className="print taped relative -rotate-3 w-2/3 max-w-60 mx-auto md:w-full">
          <Image
            src="/images/classic-crumb.jpg"
            alt="Slices of sourdough on a striped linen towel"
            width={480}
            height={640}
            loading="eager"
            sizes="240px"
          />
        </div>
        <blockquote className="font-serif text-2xl lg:text-3xl leading-snug text-olive">
          &ldquo;{featured}&rdquo;
        </blockquote>
      </div>
      <div className="columns-1 md:columns-2 gap-14">
        {others.map((quote) => (
          <blockquote
            key={quote}
            className="break-inside-avoid border-t border-golden/50 py-7 text-lg leading-relaxed text-brown-medium"
          >
            &ldquo;{quote}&rdquo;
          </blockquote>
        ))}
      </div>
    </>
  );
}
