"use client";

import { useEffect, useState } from "react";

const GREETINGS = [
  "Hello",
  "مرحبا",
  "Bonjour",
  "Hola",
  "Ciao",
  "Hallo",
  "Welcome",
];

export function Preloader() {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (index < GREETINGS.length - 1) {
      const delay = index === 0 ? 450 : 220;
      const timer = setTimeout(() => setIndex((prev) => prev + 1), delay);
      return () => clearTimeout(timer);
    }

    const exitTimer = setTimeout(() => setExiting(true), 350);
    const hideTimer = setTimeout(() => setDone(true), 950);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, [index]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[70] flex items-center justify-center bg-[#0a0a0b] text-[#f5f4ef] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center gap-4 px-6">
        <span className="h-3 w-3 rounded-full bg-[#df3328] shadow-[0_0_14px_#df3328]" />
        <span className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
          {GREETINGS[index]}
        </span>
      </div>
    </div>
  );
}
