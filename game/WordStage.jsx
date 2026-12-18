import { useState } from "react";
import { Loader2, Volume2 } from "lucide-react";

export default function WordStage({ word, draft, onDraftChange, onSubmit, submitting, error }) {
  const [playing, setPlaying] = useState(false);

  const playAudio = () => {
    if (!word?.audioUrl) return;
    setPlaying(true);
    const audio = new Audio(word.audioUrl);
    audio.onended = () => setPlaying(false);
    audio.onerror = () => setPlaying(false);
    audio.play().catch(() => setPlaying(false));
  };

  return (
    <div className="animate-pop">
      <div className="flex items-center gap-3">
        <span className="eyebrow text-muted-foreground">Word {word.position} of 7</span>
        {word.partOfSpeech && (
          <span className="rounded-full border border-white/10 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
            {word.partOfSpeech}
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        <h1 className="font-display text-5xl leading-none tracking-tight text-foreground sm:text-6xl">
          {word.word}
        </h1>
        {word.audioUrl && (
          <button
            type="button"
            onClick={playAudio}
            className="mb-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition hover:border-primary/40 hover:text-primary"
            aria-label="Hear the word"
          >
            {playing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
          </button>
        )}
      </div>
      {word.phonetic && <p className="mt-2 font-mono text-sm text-muted-foreground">/{word.phonetic}/</p>}

      <form
        className="mt-6"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <label htmlFor="definition" className="text-sm font-medium text-foreground">
          Type a synonym for this word
        </label>
        <textarea
          id="definition"
          value={draft}
          onChange={(event) => onDraftChange(event.target.value)}
          rows={3}
          maxLength={30}
          placeholder="One word that means the same thing."
          className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3.5 text-base leading-relaxed text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/50"
        />
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>One submission per word. You cannot change it afterwards.</span>
          <span className="font-mono">{draft.length}/30</span>
        </div>

        {error && <p className="mt-3 rounded-lg bg-destructive/15 px-3 py-2 text-sm text-destructive">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Submit synonym
        </button>
      </form>

      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        A real synonym earns <span className="text-foreground">150</span> points plus{" "}
        <span className="text-foreground">100</span> for every letter it uses: &ldquo;big&rdquo; scores{" "}
        <span className="text-foreground">450</span>, &ldquo;large&rdquo; scores{" "}
        <span className="text-foreground">650</span>. Anything that is not a synonym scores nothing.
      </p>
    </div>
  );
}