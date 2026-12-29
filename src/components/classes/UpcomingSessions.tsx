"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import Script from "next/script";
import { HAYLEE_SMS_HREF } from "@/lib/contact";
import { isSoldOut, sessionLabels } from "@/lib/class-schedule";
import { useClassSessions } from "./useClassSessions";

const CAL_LINK = "haylee-luo-0ci8if/sourdough-class";
const FULL_CALENDAR_URL = `https://cal.com/${CAL_LINK}`;

// Cal.com embed loader + golden branding. Elements with data-cal-link open a
// popup on click (the script delegates, so React-rendered cards bind fine).
const CAL_EMBED_SNIPPET = `
(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
Cal("init", {origin:"https://app.cal.com"});
Cal("ui", { hideEventTypeDetails:false, layout:"month_view", styles:{ branding:{ brandColor:"#B8864E" } } });
`;

// The embed delegates clicks to document. Keep the native link for new-tab
// gestures and as a fallback until the actual modal (not the loader) is ready.
function handleCalendarClick(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    event.stopPropagation();
  } else if (customElements.get("cal-modal-box")) {
    event.preventDefault();
  }
}

function spotsNote(spotsLeft: number | null) {
  if (spotsLeft === null) return null;
  if (spotsLeft <= 0) return "Sold out";
  if (spotsLeft === 1) return "Last seat";
  return `${spotsLeft} spots left`;
}

export default function UpcomingSessions() {
  const schedule = useClassSessions();
  const sessions = schedule?.sessions ?? [];
  const years = new Set(sessions.map((session) => session.date.slice(0, 4)));

  return (
    <div>
      <Script id="cal-embed" strategy="afterInteractive">
        {CAL_EMBED_SNIPPET}
      </Script>
      <h2 className="flex items-baseline justify-between font-serif text-[clamp(38px,3.8vw,72px)] tracking-tight leading-none text-brown-dark">
        Class dates
        {years.size === 1 && <em className="script">{sessions[0].date.slice(0, 4)}</em>}
      </h2>
      <p className="mt-4 mb-5 text-sm leading-relaxed">
        All times are Pacific. Please cancel at least three days before class.
      </p>
      {!schedule ? (
        <p role="status" className="py-8">
          Checking dates…
        </p>
      ) : sessions.length === 0 ? (
        <p className="border-y border-golden/50 py-6">
          No dates to show right now.{" "}
          <a href={HAYLEE_SMS_HREF} className="text-link">
            Text Haylee about the next class
          </a>
          .
        </p>
      ) : (
        <ul className="divide-y divide-golden/50 border-y border-golden/50">
          {sessions.map((session) => {
            const labels = sessionLabels(session, schedule.timezone);
            const note = spotsNote(session.spotsLeft);
            return (
              <li key={session.start} className="flex items-center justify-between gap-2 py-3.5 sm:py-4">
                <time dateTime={session.start} className="flex items-center gap-3 sm:gap-5">
                  <span className="flex w-10 sm:w-14 flex-col items-center">
                    <span className="text-xs uppercase tracking-widest font-medium text-golden-dark">
                      {labels.month}
                    </span>
                    <span className="font-serif text-[32px] leading-none sm:text-[40px] lining-nums">
                      {labels.day}
                    </span>
                    {years.size > 1 && <span className="text-xs">{labels.year}</span>}
                  </span>
                  <span>
                    <span className="block font-serif text-[clamp(20px,1.9vw,30px)] tracking-tight leading-tight text-brown-dark">
                      {labels.weekday}
                    </span>
                    <span className="text-[13px] sm:text-sm">{labels.hours}</span>
                  </span>
                </time>
                <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-4">
                  {note && <span className="text-olive text-xs sm:text-sm font-medium">{note}</span>}
                  {!isSoldOut(session) && (
                    <a
                      href={session.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleCalendarClick}
                      data-cal-link={session.calLink}
                      data-cal-config={JSON.stringify({
                        month: session.date.slice(0, 7),
                        date: session.date,
                        layout: "month_view",
                      })}
                      aria-label={`Reserve a seat on ${labels.full} at ${labels.hours}`}
                      className="book-link min-h-11 px-4 sm:px-6 text-sm"
                    >
                      Reserve
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-5 text-pretty text-sm leading-relaxed">
        New class dates are released at the end of each month.
      </p>
      <div className="mt-3 flex flex-wrap gap-5">
        <a
          href={FULL_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCalendarClick}
          data-cal-link={CAL_LINK}
          data-cal-config='{"layout":"month_view"}'
          className="text-link"
        >
          Browse the full calendar
        </a>
        <Link href="/reviews" className="text-link">
          Student reviews
        </Link>
      </div>
    </div>
  );
}
