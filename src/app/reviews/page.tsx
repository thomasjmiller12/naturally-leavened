import Link from "next/link";
import Testimonials from "@/components/classes/Testimonials";

export const metadata = { title: "Student reviews | Naturally Leavened" };

export default function ReviewsPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 lg:px-8 pt-28 lg:pt-36 pb-20 text-brown-dark">
      <h1 className="font-serif text-5xl sm:text-6xl tracking-tight">Student reviews</h1>
      <Testimonials />
      <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
        <Link
          href="/classes"
          className="bg-olive text-warm-white font-semibold px-7 py-3.5 rounded-full hover:bg-brown-dark transition-colors"
        >
          Book a class
        </Link>
        <Link
          href="/gallery"
          className="text-brown-medium underline underline-offset-4 font-medium"
        >
          See class photos
        </Link>
      </div>
    </section>
  );
}
