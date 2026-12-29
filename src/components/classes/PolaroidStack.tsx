"use client";

import { useState } from "react";
import Image from "next/image";
import { CLASS_STEPS } from "@/lib/class-photos";

const positions = [
  "z-30 -rotate-3",
  "z-20 rotate-3 translate-x-3 translate-y-2",
  "z-10 -rotate-2 -translate-x-3 translate-y-4",
];

export default function PolaroidStack() {
  const [top, setTop] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setTop((top + 1) % CLASS_STEPS.length)}
      aria-label={`Next class photo. Showing ${top + 1} of ${CLASS_STEPS.length}. ${CLASS_STEPS[top].alt}`}
      className="relative mx-auto aspect-[4/5] w-[85%] max-w-xs cursor-pointer focus-visible:outline-offset-8"
    >
      {CLASS_STEPS.map((photo, i) => {
        const position = (i - top + CLASS_STEPS.length) % CLASS_STEPS.length;
        return (
          <span
            key={photo.file}
            aria-hidden={position !== 0}
            className={`print absolute inset-0 flex flex-col motion-safe:transition-transform ${positions[position]}`}
          >
            <span className="relative flex-1">
              <Image
                src={`/images/students/${photo.file}.webp`}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 420px) 80vw, 320px"
              />
            </span>
            <span className="flex items-center justify-between px-2 pt-2 font-hand text-2xl text-olive">
              {photo.caption}
              <span className="text-lg">
                {i + 1} / {CLASS_STEPS.length}
              </span>
            </span>
          </span>
        );
      })}
    </button>
  );
}
