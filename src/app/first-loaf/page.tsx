import Image from "next/image";
import Link from "next/link";
import FirstLoaves from "@/components/classes/FirstLoaves";

export const metadata = { title: "First loaf! | Naturally Leavened" };

export default function FirstLoafPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-32 lg:pt-36 pb-20">
      <div className="flex gap-5 sm:gap-12 justify-center items-center mb-12 sm:mb-16">
        <div className="print taped relative -rotate-6 w-1/3 max-w-40 shrink-0">
          <Image
            src="/images/students/first-loaf.webp"
            alt="A smiling student holding up her first loaf"
            width={480}
            height={640}
            sizes="160px"
          />
        </div>
        <div className="max-w-md">
          <h1 className="font-serif text-[clamp(2.25rem,8vw,4rem)] leading-tight text-brown-dark tracking-tight">
            First <em className="script">loaf!</em>
          </h1>
          <p className="mt-3 text-brown-medium sm:text-lg leading-relaxed">
            My students take their dough home to bake. Here&rsquo;s what came out of their ovens.
          </p>
        </div>
      </div>
      <FirstLoaves />
      <div className="flex flex-wrap gap-6 justify-center items-center mt-14">
        <Link
          href="/classes"
          className="bg-olive text-warm-white font-semibold px-7 py-3.5 rounded-full hover:bg-brown-dark transition-colors"
        >
          Book a class
        </Link>
        <a
          className="font-medium text-brown-medium underline underline-offset-4"
          href="mailto:hey.lee.luo@gmail.com?subject=My%20first%20loaf"
        >
          Email me your loaf photo
        </a>
      </div>
    </section>
  );
}
