import { useState } from "react";
import { AtSign, Loader2 } from "lucide-react";
import { claimUsername } from "@/lib/game-fns";

export default function UsernameGate({ onClaimed, compact = false }) {
  const [value, setValue] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    const name = value.trim();
    if (!/^[A-Za-z0-9_]{3,16}$/.test(name)) {
      setError("3 to 16 letters, numbers or underscores.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const result = await claimUsername({ data: { username: name } });
      if (!result.ok) {
        setError(result.reason === "taken" ? "That handle is already taken." : "Pick a handle of 3-16 letters or numbers.");
        return;
      }
      onClaimed?.(result.username);
    } catch {
      setError("Could not save that handle. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={compact ? "" : "surface rounded-2xl p-5 sm:p-6"}>
      <h2 className="font-display text-xl text-foreground">Claim your handle</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        Your handle is what other players see on the leaderboards. It can be changed later.
      </p>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="wordlover"
            maxLength={16}
            className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-9 pr-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/50"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:opacity-60"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          Save handle
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}