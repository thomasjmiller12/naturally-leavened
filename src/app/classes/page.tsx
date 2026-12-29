import Image from "next/image";
import Link from "next/link";
import PolaroidStack from "@/components/classes/PolaroidStack";
import UpcomingSessions from "@/components/classes/UpcomingSessions";
import PrivateGroups from "@/components/classes/PrivateGroups";
import { ClassPrice, HolidayOffer } from "@/components/seasonal/Holiday";
import { HAYLEE_PHONE_LABEL, HAYLEE_SMS_HREF } from "@/lib/contact";
import { TAKEAWAYS } from "@/lib/takeaways";
import { PHOTOS } from "@/lib/class-photos";
import { CLASS_SIZE } from "@/lib/class-schedule";
import styles from "./Classes.module.css";

export const metadata = { title: "Sourdough classes in Castro Valley | Naturally Leavened" };

export default function ClassesPage() {
  return (
    <div className="pt-[var(--masthead)] pb-20 text-brown-medium">
      <HolidayOffer />
      <section className={styles.booking}>
        <div className={styles.schedule}>
          <div className={styles.intro}>
            <h1 className="page-title text-brown-dark">
              Sourdough <em className="script">classes</em>
            </h1>
            <p className="mt-6 max-w-sm text-base sm:text-[17px] leading-relaxed">
              Three hours in Castro Valley, CA, with{" "}
              <span className="whitespace-nowrap">{CLASS_SIZE} bakers.</span> Beginners are welcome.
            </p>
            <p className="mt-3 mb-5 font-semibold text-brown-dark">
              <ClassPrice />
            </p>
            <a href="#private-groups" className="text-link">
              Ask about a private class
            </a>
            <Link className={`print taped ${styles.photo}`} href="/gallery">
              <Image
                src={PHOTOS.scoring.src}
                alt={PHOTOS.scoring.alt}
                width={480}
                height={640}
                sizes="250px"
                loading="eager"
                className="aspect-[5/4] w-full object-cover object-[50%_64%]"
              />
              <span className="block pt-1 text-center font-hand text-2xl">Scoring the loaf</span>
            </Link>
          </div>
          <UpcomingSessions />
        </div>
      </section>

      <section className="mx-auto grid w-[var(--sheet)] max-w-6xl items-center gap-16 py-20 md:grid-cols-2 lg:gap-24 lg:py-28">
        <PolaroidStack />
        <div>
          <h2 className="font-serif text-5xl text-brown-dark tracking-tight">
            What you&rsquo;ll take <em className="script">home</em>
          </h2>
          <ul className="mt-6 space-y-3 list-disc pl-5 marker:text-golden-dark">
            {TAKEAWAYS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 text-olive font-medium underline-offset-4">
            <Link href="/gallery" className="underline">
              Class photos
            </Link>
            <Link href="/first-loaf" className="underline">
              Students&rsquo; first loaves
            </Link>
          </div>
        </div>
      </section>

      <PrivateGroups />

      <section className="max-w-2xl mx-auto mt-20 px-6">
        <h2 className="font-serif text-4xl text-brown-dark tracking-tight">Before class</h2>
        <h3 className="font-semibold mt-8">Do I need baking experience?</h3>
        <p className="leading-relaxed mt-2">
          No. We&rsquo;ll work through every step together, starting with how to feed your starter.
        </p>
        <h3 className="font-semibold mt-6">What should I bring?</h3>
        <p className="leading-relaxed mt-2">
          I provide the ingredients and tools. Come hungry! We&rsquo;ll share fresh bread before you
          leave.
        </p>
        <h3 className="font-semibold mt-6">When do I bake my loaf?</h3>
        <p className="leading-relaxed mt-2">
          You&rsquo;ll shape your loaf in class and bake it in your own oven.
        </p>
        <p className="mt-8">
          More questions?{" "}
          <a className="underline underline-offset-4" href={HAYLEE_SMS_HREF}>
            Text me at {HAYLEE_PHONE_LABEL}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
