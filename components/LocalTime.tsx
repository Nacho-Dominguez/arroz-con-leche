"use client";

import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Montevideo",
});

function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}

/** Live local time in Montevideo. Empty on the server to avoid a mismatch. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, () => fmt.format(new Date()), () => "");
  return <span suppressHydrationWarning>{time}</span>;
}
