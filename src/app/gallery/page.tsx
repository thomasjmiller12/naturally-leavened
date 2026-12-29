import Link from "next/link";
import ClassGallery from "@/components/classes/ClassGallery";

export const metadata = { title: "Class gallery | Naturally Leavened" };

export default function GalleryPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-28 lg:pt-36 pb-20">
      <div className="flex flex-wrap justify-between items-baseline gap-5 mb-12">
        <h1 className="font-serif text-5xl sm:text-6xl text-brown-dark tracking-tight">
          Inside a class
        </h1>
        <Link href="/first-loaf" className="font-medium text-olive underline underline-offset-4">
          See the first loaves
        </Link>
      </div>
      <ClassGallery />
      <div className="flex justify-center items-center flex-wrap gap-6 mt-14">
        <Link
          href="/classes"
          className="bg-olive text-warm-white font-semibold px-7 py-3.5 rounded-full hover:bg-brown-dark transition-colors"
        >
          Book a class
        </Link>
        <Link
          href="/classes#private-groups"
          className="text-brown-medium font-medium underline underline-offset-4"
        >
          Ask about a private class
        </Link>
      </div>
    </section>
  );
}
