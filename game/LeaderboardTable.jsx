import { cn } from "@/lib/utils";

const rankStyle = (rank) => {
  if (rank === 1) return "bg-[#F5C451]/15 text-[#F5C451] border-[#F5C451]/40";
  if (rank === 2) return "bg-[#C9D3E0]/12 text-[#C9D3E0] border-[#C9D3E0]/30";
  if (rank === 3) return "bg-[#D08A5B]/15 text-[#D08A5B] border-[#D08A5B]/35";
  return "border-white/8 text-muted-foreground";
};

export default function LeaderboardTable({ entries = [], viewerId, valueLabel = "Points", showChallenges = false, emptyLabel }) {
  if (!entries.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 px-6 py-12 text-center">
        <p className="max-w-sm text-sm text-muted-foreground">{emptyLabel || "Nobody has scored here yet."}</p>
      </div>
    );
  }

  const columns = showChallenges
    ? "grid-cols-[2.5rem_1fr_4.5rem] sm:grid-cols-[3rem_1fr_5rem_5rem]"
    : "grid-cols-[2.5rem_1fr_4.5rem] sm:grid-cols-[3rem_1fr_5rem]";

  return (
    <div className="overflow-hidden rounded-xl border border-white/8">
      <div
        className={cn(
          "hidden gap-3 border-b border-white/8 px-4 py-2.5 text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground sm:grid",
          columns,
        )}
      >
        <span>Rank</span>
        <span>Player</span>
        {showChallenges && <span className="text-right">Days</span>}
        <span className="text-right">{valueLabel}</span>
      </div>
      <ul className="divide-y divide-white/5">
        {entries.map((entry) => {
          const isViewer = viewerId && entry.userId === viewerId;
          return (
            <li
              key={`${entry.userId}-${entry.rank}`}
              className={cn(
                "grid items-center gap-3 px-4 py-3 transition",
                columns,
                isViewer && "bg-primary/[0.07]",
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-semibold",
                  rankStyle(entry.rank),
                )}
              >
                {entry.rank}
              </span>
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-bold uppercase"
                  style={{
                    backgroundColor: `${entry.avatarColor || "#F5C451"}22`,
                    color: entry.avatarColor || "#F5C451",
                  }}
                >
                  {(entry.username || "?").slice(0, 2)}
                </span>
                <span className="truncate text-sm font-medium text-foreground">
                  {entry.username || "Player"}
                  {isViewer && <span className="ml-2 text-[0.6rem] uppercase tracking-[0.14em] text-primary">you</span>}
                </span>
              </span>
              {showChallenges && (
                <span className="hidden text-right font-mono text-sm text-muted-foreground sm:block">
                  {entry.challenges ?? 0}
                </span>
              )}
              <span className="text-right font-mono text-sm font-semibold text-foreground">{entry.points ?? 0}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}