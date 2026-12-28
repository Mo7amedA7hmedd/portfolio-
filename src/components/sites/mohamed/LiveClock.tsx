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
    <div className="flex flex-col items-end font-mono text-xs tracking-wider text-zinc-400">
      <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-400/80">
        CAIRO · LOCAL TIME
      </span>
      <span className="mt-1 text-sm font-medium text-zinc-100 tabular-nums">
        {time} <span className="text-zinc-500">GMT+2</span>
      </span>
    </div>
  );
}
