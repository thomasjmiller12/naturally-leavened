"use client";

import Image from "next/image";
import { useState } from "react";

const loaves = [
  {
    file: "oven",
    crust: "Golden loaf on parchment beside a turquoise Dutch oven",
    crumb: "The two halves on a red cutting board",
  },
  {
    file: "crossed",
    crust: "A round loaf with crossed scores held above a stove",
    crumb: "The airy interior of the loaf held above the stove",
  },
  {
    file: "cooling",
    crust: "A crackly loaf on a black cooling rack",
    crumb: "The two halves held upright over the cooling rack",
  },
];

function LoafPrint({ loaf, compact }: { loaf: (typeof loaves)[number]; compact: boolean }) {
  const [cut, setCut] = useState(false);

  return (
    <button
      type="button"
      className="print w-full odd:rotate-2 even:-rotate-2 cursor-pointer group focus-visible:outline-offset-4"
      onClick={() => setCut(!cut)}
      aria-label={cut ? `See the crust: ${loaf.crumb}` : `See inside: ${loaf.crust}`}
    >
      <span
        className={`relative block [perspective:1200px] ${compact ? "aspect-square" : "aspect-[4/5]"}`}
      >
        <span
          className={`block absolute inset-0 [transform-style:preserve-3d] motion-safe:transition-transform motion-safe:duration-500 ${cut ? "[transform:rotateY(180deg)]" : ""}`}
        >
          {(["crust", "crumb"] as const).map((side) => (
            <span
              key={side}
              aria-hidden={cut !== (side === "crumb")}
              className={`absolute inset-0 backface-hidden ${side === "crumb" ? "[transform:rotateY(180deg)]" : ""}`}
            >
              <Image
                src={`/images/students/${loaf.file}-${side}.webp`}
                alt={loaf[side]}
                fill
                loading={!compact && side === "crust" ? "eager" : "lazy"}
                sizes={
                  compact
                    ? "(max-width: 1152px) 31vw, 350px"
                    : "(max-width: 640px) 90vw, (max-width: 1152px) 32vw, 350px"
                }
                className="object-cover"
              />
            </span>
          ))}
        </span>
      </span>
      <span
        className={`inline-flex items-center gap-2 py-2 text-olive font-hand text-2xl lg:text-3xl group-hover:underline underline-offset-4 ${compact ? "max-sm:text-[clamp(15px,4vw,20px)] max-sm:py-0 max-sm:[&>svg]:hidden" : ""}`}
      >
        {cut ? "See crust" : "See inside"}
        <svg
          aria-hidden="true"
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 10a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6" />
        </svg>
      </span>
    </button>
  );
}

export default function FirstLoaves({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`grid sm:grid-cols-3 sm:gap-5 lg:gap-10 mx-auto ${compact ? "grid-cols-3 gap-2 max-sm:[&>button]:p-1.5 max-sm:[&>button]:pb-1" : "gap-8 max-sm:max-w-sm"}`}
    >
      {loaves.map((loaf) => (
        <LoafPrint key={loaf.file} loaf={loaf} compact={compact} />
      ))}
    </div>
  );
}
