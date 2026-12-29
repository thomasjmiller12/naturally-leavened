"use client";

import { useRef, useState, type MouseEvent } from "react";
import { HAYLEE_SMS_HREF } from "@/lib/contact";

export default function PrivateGroups() {
  const groupSize = useRef<HTMLInputElement>(null);
  const [size, setSize] = useState("");
  const [dates, setDates] = useState("");
  const message = encodeURIComponent(
    "Hi Haylee! I’m interested in a private sourdough class" +
      (size ? ` for ${size} people` : "") +
      ". " +
      (dates.trim() ? `Our preferred dates are ${dates.trim()}. ` : "") +
      "Could you let me know your availability and pricing?",
  );

  function checkSize(event: MouseEvent<HTMLAnchorElement>) {
    if (!groupSize.current?.reportValidity()) event.preventDefault();
  }

  return (
    <section
      id="private-groups"
      className="mx-auto w-[var(--sheet)] max-w-6xl scroll-mt-24 bg-brown-deep text-warm-white grid md:grid-cols-2 gap-8 lg:gap-16 items-center p-6 sm:p-12 rounded-sm"
    >
      <div>
        <h2 className="font-serif text-5xl tracking-tight">Private groups</h2>
        <p className="mt-4 max-w-sm leading-relaxed">
          Want the kitchen to yourselves? Tell me how many people are coming and when you&rsquo;d
          like to bake. I&rsquo;ll get back to you with dates and pricing.
        </p>
        <p className="mt-4 text-sm">hey.lee.luo@gmail.com</p>
      </div>
      <div className="space-y-5">
        <label className="block text-sm font-medium">
          Group size
          <input
            ref={groupSize}
            type="number"
            min="2"
            inputMode="numeric"
            placeholder="4"
            value={size}
            onChange={(event) => setSize(event.target.value)}
            className="block w-full bg-warm-white text-brown-dark mt-2 rounded-lg px-4 py-3 text-base"
          />
        </label>
        <label className="block text-sm font-medium">
          Preferred dates
          <input
            type="text"
            placeholder="Saturday afternoons in March"
            maxLength={140}
            value={dates}
            onChange={(event) => setDates(event.target.value)}
            className="block w-full bg-warm-white text-brown-dark mt-2 rounded-lg px-4 py-3 text-base"
          />
        </label>
        <div className="flex items-center flex-wrap gap-5">
          <a
            onClick={checkSize}
            href={`mailto:hey.lee.luo@gmail.com?subject=Private%20sourdough%20class&body=${message}`}
            className="inline-block font-semibold bg-warm-white text-olive rounded-full px-6 py-3 hover:bg-cream"
          >
            Open email draft
          </a>
          <a
            onClick={checkSize}
            href={`${HAYLEE_SMS_HREF}?body=${message}`}
            className="underline underline-offset-4 font-medium"
          >
            Text Haylee
          </a>
        </div>
      </div>
    </section>
  );
}
