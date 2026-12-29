import Link from "next/link";
import WhatIsSourdough from "@/components/home/WhatIsSourdough";

export const metadata = { title: "Sourdough recipes | Naturally Leavened" };

export default function RecipesPage() {
  return (
    <>
      <section className="mx-auto w-[var(--sheet)] pt-32 pb-14 text-center md:pt-44 md:pb-24">
        <h1 className="page-title">
          Sourdough <em className="script">recipes</em>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-balance leading-relaxed text-brown-medium sm:text-lg">
          I&rsquo;m testing and photographing my favorite recipes. In the meantime, we can bake together
          in Castro Valley.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <Link className="book-link" href="/classes">
            See class dates
          </Link>
          <a
            className="text-link"
            href="mailto:hey.lee.luo@gmail.com?subject=Recipe%20updates&body=Hi%20Haylee%2C%20could%20you%20let%20me%20know%20when%20your%20recipes%20are%20ready%3F"
          >
            Email Haylee for recipe updates
          </a>
        </div>
      </section>
      <WhatIsSourdough />
    </>
  );
}
