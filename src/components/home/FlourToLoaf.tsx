import Image from "next/image";
import Link from "next/link";

const steps = [
  { name: "Starter", img: "/images/journey/01-starter.svg" },
  { name: "Mix", img: "/images/journey/02-mix.svg" },
  { name: "Fold", img: "/images/journey/03-stretch.svg" },
  { name: "Rise", img: "/images/journey/04-proof.svg" },
  { name: "Score", img: "/images/journey/05-score.svg" },
  { name: "Bake", img: "/images/journey/06-bloom.svg" },
  { name: "Share", img: "/images/journey/07-crumb.svg" },
];

export default function FlourToLoaf() {
  return (
    <section
      id="process"
      className="mx-auto w-[var(--sheet)] max-w-6xl border-t border-golden/40 py-16 text-center lg:py-24"
    >
      <h2 className="font-serif text-5xl leading-tight tracking-tight">
        From flour to <em className="script">loaf</em>
      </h2>
      <ol className="mx-auto my-12 grid gap-5 max-lg:max-w-xs lg:grid-cols-7">
        {steps.map((step) => (
          <li
            key={step.img}
            className="flex items-center gap-5 text-left lg:flex-col lg:gap-3 lg:text-center"
          >
            <Image
              src={step.img}
              alt=""
              width={96}
              height={96}
              className="size-20 rounded-full border border-golden/30 bg-white lg:size-24"
            />
            <span className="font-serif text-2xl">{step.name}</span>
          </li>
        ))}
      </ol>
      <Link href="/gallery" className="text-link">
        See inside a class
      </Link>
    </section>
  );
}
