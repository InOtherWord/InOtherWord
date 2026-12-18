import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function split(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    h: String(Math.floor(total / 3600)).padStart(2, "0"),
    m: String(Math.floor((total % 3600) / 60)).padStart(2, "0"),
    s: String(total % 60).padStart(2, "0"),
  };
}

export default function Countdown({ targetIso, className, compact = false }) {
  const [parts, setParts] = useState(null);

  useEffect(() => {
    if (!targetIso) return;
    const tick = () => setParts(split(new Date(targetIso).getTime() - Date.now()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  const value = parts ?? { h: "--", m: "--", s: "--" };

  if (compact) {
    return (
      <span className={cn("font-mono tabular-nums tracking-tight", className)}>
        {value.h}:{value.m}:{value.s}
      </span>
    );
  }

  return (
    <div className={cn("flex items-end gap-2", className)}>
      {[
        { v: value.h, l: "hrs" },
        { v: value.m, l: "min" },
        { v: value.s, l: "sec" },
      ].map((unit, i) => (
        <div key={unit.l} className="flex items-end gap-2">
          {i > 0 && <span className="pb-2 text-2xl text-white/20">:</span>}
          <div className="text-center">
            <div className="font-mono text-3xl font-semibold tabular-nums leading-none text-foreground sm:text-4xl">
              {unit.v}
            </div>
            <div className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">{unit.l}</div>
          </div>
        </div>
      ))}
    </div>
  );
}