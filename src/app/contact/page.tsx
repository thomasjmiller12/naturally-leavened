import Image from "next/image";
import Link from "next/link";
import { HAYLEE_PHONE_LABEL, HAYLEE_SMS_HREF, HAYLEE_TEL_HREF } from "@/lib/contact";

export const metadata = { title: "Contact Haylee | Naturally Leavened" };

export default function ContactPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 lg:px-8 pt-28 md:pt-36 pb-20 grid md:grid-cols-[1.4fr_1fr] items-center gap-16 text-brown-medium">
      <div>
        <h1 className="page-title text-brown-dark">
          Get in <em className="script">touch</em>
        </h1>
        <p className="mt-6 text-lg leading-relaxed">
          Have a question about a class or a custom loaf? Text me at{" "}
          <a className="underline underline-offset-4 whitespace-nowrap" href={HAYLEE_SMS_HREF}>
            {HAYLEE_PHONE_LABEL}
          </a>{" "}
          or{" "}
          <a className="underline underline-offset-4" href={HAYLEE_TEL_HREF}>
            give me a call
          </a>
          .
        </p>
        <dl className="my-8 divide-y divide-golden/50 border-y border-golden/50">
          <div className="flex flex-wrap justify-between gap-2 py-5">
            <dt>Email</dt>
            <dd>
              <a
                className="font-semibold text-olive underline underline-offset-4"
                href="mailto:hey.lee.luo@gmail.com"
              >
                hey.lee.luo@gmail.com
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-5">
            <dt>Instagram</dt>
            <dd>
              <a
                className="font-semibold text-olive underline underline-offset-4"
                href="https://www.instagram.com/naturally_leavened/"
                target="_blank"
                rel="noopener noreferrer"
              >
                @naturally_leavened
              </a>
            </dd>
          </div>
        </dl>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/classes#private-groups"
            className="bg-olive text-warm-white font-semibold px-6 py-3.5 rounded-full hover:bg-brown-dark transition-colors"
          >
            Ask about a private class
          </Link>
          <Link href="/classes" className="font-medium underline underline-offset-4">
            See class dates
          </Link>
        </div>
      </div>
      <figure className="print taped relative rotate-3 mx-auto w-[85%] max-w-xs">
        <Image
          src="/images/haylee-portrait.jpg"
          alt="Haylee smiling by the water"
          width={480}
          height={640}
          loading="eager"
          sizes="320px"
        />
        <figcaption className="pt-2 text-center font-hand text-3xl text-olive">Haylee</figcaption>
      </figure>
    </section>
  );
}
