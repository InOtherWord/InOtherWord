import { cn } from "@/lib/utils";

const OPTIONS = [
  { key: "easy", label: "Easy", hint: "3 letters" },
  { key: "medium", label: "Medium", hint: "4 letters" },
  { key: "hard", label: "Hard", hint: "5 letters" },
];

export default function DifficultyPicker({ value, onChange, disabled }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Difficulty">
      {OPTIONS.map((option) => {
        const active = option.key === value;
        return (
          <button
            key={option.key}
            type="button"
            onClick={() => onChange(option.key)}
            disabled={disabled}
            aria-pressed={active}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-left transition",
              active
                ? "border-primary/60 bg-primary/12 text-foreground"
                : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-foreground",
              disabled && "cursor-not-allowed opacity-60",
            )}
          >
            <span className="block text-xs font-semibold">{option.label}</span>
            <span className="block text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">{option.hint}</span>
          </button>
        );
      })}
    </div>
  );
}