import Link from "next/link";
import PolaroidStack from "@/components/classes/PolaroidStack";
import UpcomingSessions from "@/components/classes/UpcomingSessions";
import PrivateGroups from "@/components/classes/PrivateGroups";
import { ClassPrice, HolidayOffer } from "@/components/seasonal/Holiday";
import { TAKEAWAYS } from "@/lib/takeaways";

export const metadata = { title: "Sourdough classes in Castro Valley | Naturally Leavened" };

export default function ClassesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-28 lg:pt-36 pb-20 text-brown-medium">
      <HolidayOffer />
      <section className="grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-start">
        <div>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-brown-dark tracking-tight">
            Sourdough classes
          </h1>
          <p className="mt-6 text-lg leading-relaxed max-w-md">
            Join me in Castro Valley, CA for three hours of hands-on baking in a group of 2–4.
            Beginners are welcome.
          </p>
          <p className="mt-4 font-semibold text-lg text-olive">
            <ClassPrice />
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 font-medium underline-offset-4">
            <a href="#private-groups" className="underline">
              Private groups
            </a>
            <Link href="/reviews" className="underline">
              Student reviews
            </Link>
          </div>
        </div>
        <div>
          <h2 className="font-serif text-3xl text-brown-dark">Upcoming classes</h2>
          <p className="text-sm my-4 leading-relaxed">
            All times are Pacific. Please cancel at least three days before class.
          </p>
          <UpcomingSessions />
        </div>
      </section>

      <section className="grid md:grid-cols-2 items-center gap-16 lg:gap-24 my-20 md:my-28">
        <PolaroidStack />
        <div>
          <h2 className="font-serif text-4xl text-brown-dark tracking-tight">
            What you&rsquo;ll take home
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

      <section className="max-w-2xl mx-auto mt-20">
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
          <a className="underline underline-offset-4" href="sms:+13855390544">
            Text me at (385) 539-0544
          </a>
          .
        </p>
      </section>
    </div>
  );
}
