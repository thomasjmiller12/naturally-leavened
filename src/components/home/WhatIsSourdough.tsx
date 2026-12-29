import Image from "next/image";

const ingredients = [
  { name: "Flour", role: "Gives the loaf its structure." },
  { name: "Water", role: "Hydrates the flour so gluten can form." },
  { name: "Salt", role: "Adds flavor and strengthens the dough." },
  {
    name: "Starter",
    role: "A living culture of yeast and bacteria that gives the loaf its rise and tang.",
  },
];

export default function WhatIsSourdough() {
  return (
    <section
      id="sourdough"
      className="mx-auto grid w-[var(--sheet)] max-w-5xl items-center justify-between gap-y-12 border-t border-golden/40 py-16 md:grid-cols-[50%_38%] md:py-24"
    >
      <div>
        <h2 className="font-serif text-5xl leading-tight tracking-tight">
          Four <em className="script">ingredients</em>
        </h2>
        <dl className="mt-8 divide-y divide-golden/40">
          {ingredients.map(({ name, role }) => (
            <div key={name} className="grid grid-cols-[6rem_1fr] items-baseline py-4">
              <dt className="font-serif text-2xl">{name}</dt>
              <dd className="leading-relaxed text-brown-medium">{role}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure className="print taped relative mx-auto w-[89%] max-w-xs rotate-3">
        <Image
          src="/images/starter-active.jpg"
          alt="Active sourdough starter bubbling over the top of a jar"
          width={480}
          height={640}
          loading="eager"
          className="aspect-[4/5] object-cover"
          sizes="320px"
        />
        <figcaption className="pt-2 text-center font-hand text-3xl">Starter at its peak</figcaption>
      </figure>
    </section>
  );
}
