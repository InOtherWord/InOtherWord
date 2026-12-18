import { ArrowRight, Check, X } from "lucide-react";

export default function AnswerReveal({ reveal, totalPoints, isLast, lastLabel = "See your results", onNext }) {
  const matched = reveal.tier === "synonym";
  const accepted = (reveal.accepted || []).filter((word) => word !== reveal.word).slice(0, 12);
  const letters = reveal.letters || 0;

  return (
    <div className="animate-pop">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="eyebrow text-muted-foreground">
            Word {reveal.position} of 7 · {reveal.word}
          </span>
          <div className="mt-1 flex flex-wrap items-baseline gap-2">
            <h2 className="font-display text-3xl text-foreground">
              {reveal.points} {reveal.points === 1 ? "point" : "points"}
            </h2>
            {matched && (
              <span className="font-mono text-sm text-muted-foreground">
                {letters} letters × 100 + 150
              </span>
            )}
          </div>
          <span
            className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] ${
              matched ? "bg-chart-2/15 text-chart-2" : "bg-white/6 text-muted-foreground"
            }`}
          >
            {matched ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
            {matched ? "Synonym" : "Not a synonym"}
          </span>
        </div>
        <div className="rounded-xl bg-primary/12 px-4 py-2 text-right">
          <div className="text-[0.6rem] uppercase tracking-[0.16em] text-primary/80">Running score</div>
          <div className="font-mono text-xl font-semibold text-primary">{totalPoints}</div>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div className="rounded-xl border border-white/8 bg-black/20 p-4">
          <div className="text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">Your answer</div>
          <p
            className={`mt-2 font-display text-2xl ${
              matched ? "text-foreground" : "text-muted-foreground line-through decoration-white/20"
            }`}
          >
            {reveal.answer}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {matched
              ? `\u201c${reveal.matchedWord || reveal.answer}\u201d means the same as \u201c${reveal.word}\u201d.`
              : `\u201c${reveal.answer}\u201d is not a synonym of \u201c${reveal.word}\u201d, so this word scores nothing.`}
          </p>
        </div>

        {accepted.length > 0 && (
          <div className="rounded-xl border border-white/8 bg-black/20 p-4">
            <div className="text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
              Other synonyms for {reveal.word}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {accepted.map((word) => (
                <span
                  key={word}
                  className="rounded-full bg-white/6 px-2.5 py-1 text-xs font-medium text-foreground/80"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onNext}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 sm:w-auto sm:px-8"
      >
        {isLast ? lastLabel : "Next word"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}