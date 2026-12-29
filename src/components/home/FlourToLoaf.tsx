import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    num: "01",
    name: "Starter",
    desc: "A living culture, bubbly and ready",
    img: "/images/journey/01-starter.svg",
  },
  { num: "02", name: "Mix", desc: "Flour, water, salt, starter", img: "/images/journey/02-mix.svg" },
  {
    num: "03",
    name: "Stretch",
    desc: "Gentle folds build strength",
    img: "/images/journey/03-stretch.svg",
  },
  { num: "04", name: "Rise", desc: "Patience deepens flavor", img: "/images/journey/04-proof.svg" },
  { num: "05", name: "Score", desc: "One confident slash", img: "/images/journey/05-score.svg" },
  { num: "06", name: "Bake", desc: "Steam, heat, a singing crust", img: "/images/journey/06-bloom.svg" },
  { num: "07", name: "Share", desc: "Broken together, warm", img: "/images/journey/07-crumb.svg" },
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
            key={step.num}
            className="flex items-center gap-5 text-left lg:flex-col lg:gap-3 lg:text-center"
          >
            <Image
              src={step.img}
              alt=""
              width={96}
              height={96}
              className="size-20 rounded-full border border-golden/30 bg-white lg:size-24"
            />
            <div>
              <h3 className="font-serif text-2xl">{step.name}</h3>
              <p className="mt-1 text-sm text-brown-medium">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href="/gallery" className="text-link">
        See inside a class
      </Link>
    </section>
  );
}
