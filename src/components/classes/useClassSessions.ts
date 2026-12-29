"use client";

import { useEffect, useState } from "react";
import type { Session } from "@/lib/class-schedule";

type Schedule = { sessions: Session[]; timezone: string };

export function useClassSessions() {
  const [schedule, setSchedule] = useState<Schedule | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/sessions", { cache: "no-store", signal: controller.signal })
      .then((response) => response.json())
      .then(({ sessions, timezone }) => {
        if (!controller.signal.aborted) {
          setSchedule({ sessions: sessions ?? [], timezone: timezone || "America/Los_Angeles" });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setSchedule({ sessions: [], timezone: "America/Los_Angeles" });
      });
    return () => controller.abort();
  }, []);

  return schedule;
}
