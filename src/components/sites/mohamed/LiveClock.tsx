"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Cairo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setTime(formatted);
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-end font-mono text-xs tracking-wider text-[var(--muted)]">
      <span className="text-[10px] uppercase tracking-[0.2em] text-[#df3328]">
        CAIRO · LOCAL TIME
      </span>
      <span className="mt-1 text-sm font-semibold text-[var(--ink)] tabular-nums">
        {time} <span className="text-[var(--muted)]">GMT+2</span>
      </span>
    </div>
  );
}
