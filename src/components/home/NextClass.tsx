"use client";

import Link from "next/link";
import { useClassSessions } from "@/components/classes/useClassSessions";
import { ClassPrice } from "@/components/seasonal/Holiday";
import { CLASS_SIZE, nextAvailable, sessionLabels } from "@/lib/class-schedule";

export default function NextClass() {
  const schedule = useClassSessions();
  const session = schedule && nextAvailable(schedule.sessions);
  const labels = session && sessionLabels(session, schedule.timezone);

  return (
    <div className="border-y border-[var(--rule)]">
      <Link
        href="/classes"
        className="group mx-auto grid w-[var(--sheet)] grid-cols-[1fr_auto] items-center justify-between gap-y-2 py-6 md:flex md:py-[clamp(23px,2.34vw,43px)]"
      >
        <span className="flex flex-col gap-1 font-serif text-[clamp(22px,2.16vw,40px)] leading-tight tracking-tight md:flex-row md:gap-[2.6vw]">
          {labels ? (
            <>
              <em className="text-golden-dark">Next class</em>
              <time dateTime={session.start}>{labels.short}</time>
            </>
          ) : (
            <em className="text-golden-dark">Sourdough classes</em>
          )}
        </span>
        <span className="col-span-2 row-start-2 flex items-center gap-4 divide-x divide-golden/60 text-sm md:gap-[2vw] md:text-[clamp(15px,1.2vw,19px)]">
          <span className="pr-4 md:pr-[2vw]">{labels ? labels.hours : `Groups of ${CLASS_SIZE}`}</span>
          <ClassPrice />
        </span>
        <span className="text-link self-end md:self-center group-hover:text-golden-dark">
          View all dates
        </span>
      </Link>
    </div>
  );
}
