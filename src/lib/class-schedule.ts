export const CLASS_SIZE = "4–5";

export type Session = {
  start: string;
  durationMins: number;
  spotsLeft: number | null;
  url: string;
  calLink: string;
  date: string;
};

export function isSoldOut(session: Session) {
  return session.spotsLeft !== null && session.spotsLeft <= 0;
}

// The API includes sold-out dates in chronological order for the class list.
export function nextAvailable(sessions: Session[]) {
  return sessions.find((session) => !isSoldOut(session));
}

export function sessionLabels(session: Session, timeZone: string) {
  const start = new Date(session.start);
  const end = new Date(start.getTime() + session.durationMins * 60_000);
  const date = (options: Intl.DateTimeFormatOptions) =>
    start.toLocaleDateString("en-US", { ...options, timeZone });
  const clock = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
  const time = (d: Date) =>
    clock
      .format(d)
      .replace(":00", "")
      .replace(/\s?(AM|PM)/, (_, p) => " " + p.toLowerCase());
  return {
    full: date({ dateStyle: "full" }),
    short: date({ weekday: "long", month: "long", day: "numeric" }),
    weekday: date({ weekday: "long" }),
    month: date({ month: "short" }),
    day: date({ day: "numeric" }),
    year: date({ year: "numeric" }),
    hours: `${time(start)} – ${time(end)}`,
  };
}
