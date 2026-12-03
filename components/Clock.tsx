"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Jakarta" });

/** Live Jakarta time. Renders a neutral label until mounted so the static HTML never shows a stale time. */
export function Clock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()) + " WIB");
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{now ?? "Jakarta time"}</span>;
}
