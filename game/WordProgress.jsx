import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function WordProgress({ total, answeredPositions, currentPosition, score }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: total }).map((_, index) => {
          const position = index + 1;
          const done = answeredPositions.includes(position);
          const current = position === currentPosition;
          return (
            <span
              key={position}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold transition",
                done && "border-transparent bg-primary/20 text-primary",
                current && !done && "border-primary/60 text-foreground",
                !done && !current && "border-white/10 text-muted-foreground",
              )}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : position}
            </span>
          );
        })}
      </div>
      <div className="flex items-center gap-3 text-sm">
        <span className="text-muted-foreground">
          {answeredPositions.length}/{total} words
        </span>
        <span className="rounded-full bg-white/[0.06] px-3 py-1 font-mono text-sm font-semibold text-foreground">
          {score} pts
        </span>
      </div>
    </div>
  );
}