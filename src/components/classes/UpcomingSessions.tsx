"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

/* Class dates built from live Cal.com availability (see
   src/app/api/sessions/route.ts). Each available date opens a golden-branded Cal.com
   popup pre-jumped to that date. */

const TEXT_HREF = "sms:+13855390544";
const TEXT_LABEL = "(385) 539-0544";
const CAL_LINK = "haylee-luo-0ci8if/sourdough-class";
const FULL_CALENDAR_URL = `https://cal.com/${CAL_LINK}`;

type ApiSession = {
  start: string; // ISO with offset, e.g. "2026-06-13T10:00:00.000-07:00"
  durationMins: number;
  spotsLeft: number | null;
  url: string; // Cal.com booking URL (fallback if popup JS unavailable)
  calLink: string; // "username/event-slug" for the embed
  date: string; // "YYYY-MM-DD" for deep-linking the popup
};

type ApiResponse = {
  configured: boolean;
  timezone?: string;
  sessions: ApiSession[];
  error?: string;
};

type State =
  | { status: "loading" }
  | { status: "ready"; sessions: ApiSession[]; timezone: string }
  | { status: "empty" };

// Cal.com embed loader + golden branding. Elements with data-cal-link open a
// popup on click (the script delegates, so React-rendered cards bind fine).
const CAL_EMBED_SNIPPET = `
(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
Cal("init", {origin:"https://app.cal.com"});
Cal("ui", { hideEventTypeDetails:false, layout:"month_view", styles:{ branding:{ brandColor:"#B8864E" } } });
`;

function fmtTime(iso: string, timezone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(new Date(iso))
    .replace(/\s?(AM|PM)/, (_, p) => p.toLowerCase());
}

function fmtDate(iso: string, timezone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "short",
    month: "short",
    year: "numeric",
    day: "numeric",
  }).format(new Date(iso));
}

function spotsNote(spotsLeft: number | null) {
  if (spotsLeft === null) return null;
  if (spotsLeft <= 0) return "Sold out";
  if (spotsLeft === 1) return "Last seat";
  return `${spotsLeft} spots left`;
}

export default function UpcomingSessions() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/sessions", { cache: "no-store" })
      .then((r) => r.json() as Promise<ApiResponse>)
      .then((data) => {
        if (cancelled) return;
        if (data.sessions && data.sessions.length > 0) {
          setState({
            status: "ready",
            sessions: data.sessions,
            timezone: data.timezone || "America/Los_Angeles",
          });
        } else {
          setState({ status: "empty" });
        }
      })
      .catch(() => {
        if (!cancelled) setState({ status: "empty" });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Script id="cal-embed" strategy="afterInteractive">
        {CAL_EMBED_SNIPPET}
      </Script>

      {state.status === "loading" && (
        <p role="status" className="py-8 text-olive">
          Checking dates…
        </p>
      )}

      {state.status === "ready" && (
        <>
          <ul className="divide-y divide-golden/40 border-y border-golden/40">
            {state.sessions.map((session) => {
              const soldOut = session.spotsLeft !== null && session.spotsLeft <= 0;
              const note = spotsNote(session.spotsLeft);
              const startMs = new Date(session.start).getTime();
              const endIso = new Date(startMs + session.durationMins * 60_000).toISOString();
              const dateLabel = fmtDate(session.start, state.timezone);
              const timeLabel = `${fmtTime(session.start, state.timezone)} – ${fmtTime(
                endIso,
                state.timezone,
              )}`;
              const calConfig = JSON.stringify({
                month: session.date.slice(0, 7),
                date: session.date,
                layout: "month_view",
              });
              return (
                <li
                  key={session.start}
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-5"
                >
                  <div>
                    <time dateTime={session.start} className="font-serif text-xl text-brown-dark">
                      {dateLabel}
                    </time>
                    <p className="mt-1 text-sm">{timeLabel}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5">
                    {note && <span className="text-olive text-sm font-medium">{note}</span>}
                    {!soldOut && (
                      <a
                        href={session.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cal-link={session.calLink}
                        data-cal-config={calConfig}
                        aria-label={`Reserve a seat on ${dateLabel} at ${timeLabel}`}
                        className="bg-olive text-warm-white rounded-full px-5 py-3 text-sm font-semibold hover:bg-brown-dark transition-colors"
                      >
                        Reserve
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="text-sm mt-5 leading-relaxed">
            <a
              href={FULL_CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cal-link={CAL_LINK}
              data-cal-config='{"layout":"month_view"}'
              className="font-semibold text-olive underline underline-offset-4"
            >
              Browse the full calendar
            </a>{" "}
            or text Haylee at{" "}
            <a href={TEXT_HREF} className="font-semibold text-olive underline underline-offset-4">
              {TEXT_LABEL}
            </a>
            .
          </p>
        </>
      )}

      {state.status === "empty" && (
        <p className="py-6 border-y border-golden/40">
          No dates to show right now.{" "}
          <a href={TEXT_HREF} className="font-semibold text-olive underline underline-offset-4">
            Text Haylee about the next class
          </a>
          .
        </p>
      )}
    </>
  );
}
