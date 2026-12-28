"use client";

interface CapabilityVisualProps {
  index: number;
}

export function CapabilityVisual({ index }: CapabilityVisualProps) {
  if (index === 0) {
    // 01: Backend & .NET — API Radar & Concentric Architecture Rings
    return (
      <div className="relative my-4 flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <div className="animate-orbit absolute inset-0 rounded-full border border-dashed border-[#df3328]/40">
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#df3328] shadow-[0_0_8px_#df3328]" />
          </div>
          <div className="animate-orbit-reverse absolute inset-4 rounded-full border border-white/15">
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/70" />
          </div>
          <div className="animate-breathe flex h-12 w-12 items-center justify-center rounded-full bg-[#df3328]/20 border border-[#df3328]/60 shadow-[0_0_24px_rgba(223,51,40,0.45)]">
            <span className="font-mono text-[10px] font-bold text-[#df3328]">
              .NET
            </span>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[9px] tracking-widest text-zinc-500">
          API · ONION · EF9
        </div>
      </div>
    );
  }

  if (index === 1) {
    // 02: Databases & Cloud — Connected Relational Schema Graph on Red Card
    return (
      <div className="relative my-4 flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-black/15">
        <svg
          viewBox="0 0 260 110"
          className="h-28 w-full max-w-[250px]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M45 55 L130 26 L215 55 L130 84 Z"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            className="animate-dash-flow"
          />
          <line
            x1="45"
            y1="55"
            x2="215"
            y2="55"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1"
          />
          <circle cx="45" cy="55" r="14" fill="rgba(255,255,255,0.16)" stroke="white" strokeWidth="1.3" />
          <text x="45" y="58" textAnchor="middle" fill="white" className="font-mono text-[8px] font-bold">
            SQL
          </text>
          <circle cx="130" cy="26" r="12" fill="rgba(255,255,255,0.16)" stroke="white" strokeWidth="1.3" />
          <text x="130" y="29" textAnchor="middle" fill="white" className="font-mono text-[7px] font-bold">
            PK
          </text>
          <circle cx="130" cy="84" r="12" fill="rgba(255,255,255,0.16)" stroke="white" strokeWidth="1.3" />
          <text x="130" y="87" textAnchor="middle" fill="white" className="font-mono text-[7px] font-bold">
            AUTH
          </text>
          <circle cx="215" cy="55" r="14" fill="white" />
          <text x="215" y="58" textAnchor="middle" fill="#df3328" className="font-mono text-[8px] font-bold">
            SYNC
          </text>
        </svg>
        <div className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[9px] tracking-widest text-white/75">
          MSSQL · FIREBASE
        </div>
      </div>
    );
  }

  if (index === 2) {
    // 03: Python & Data — TF-IDF Vector Spectrum Bars
    const heights = [38, 64, 52, 86, 44, 95, 70, 58, 82, 48, 74, 60];
    return (
      <div className="relative my-4 flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 px-6">
        <div className="flex h-20 w-full max-w-[230px] items-end justify-between gap-2">
          {heights.map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`w-full rounded-t-md transition-all duration-500 ${
                i % 3 === 0
                  ? "animate-eq-1 bg-[#df3328]"
                  : i % 2 === 0
                  ? "animate-eq-2 bg-[#df3328]/55"
                  : "animate-eq-3 bg-[var(--ink)]/25"
              }`}
            />
          ))}
        </div>
        <div className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[9px] tracking-widest text-[var(--muted)]">
          TF-IDF · ANALYTICS
        </div>
      </div>
    );
  }

  // 04: Teaching & Mentorship — Algorithmic Step Progression Flow
  return (
    <div className="relative my-4 flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 px-5">
      <div className="flex w-full max-w-[250px] items-center justify-between">
        {["LOGIC", "CODE", "BUILD"].map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div
              className={`flex h-12 w-14 flex-col items-center justify-center rounded-xl border font-mono text-[9px] font-bold tracking-wider ${
                i === 2
                  ? "border-[#df3328] bg-[#df3328] text-white shadow-[0_0_16px_rgba(223,51,40,0.35)]"
                  : "border-[var(--line)] bg-[var(--paper)] text-[var(--ink)]"
              }`}
            >
              <span className="text-[8px] opacity-60">0{i + 1}</span>
              <span>{step}</span>
            </div>
            {i < 2 && (
              <div className="h-[1.5px] w-5 bg-gradient-to-r from-[#df3328]/60 to-[#df3328]" />
            )}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[9px] tracking-widest text-[var(--muted)]">
        ISCHOOL · STEM
      </div>
    </div>
  );
}
