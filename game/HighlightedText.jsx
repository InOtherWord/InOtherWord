import { matchKey } from "@/lib/word-match";

// Highlights every occurrence of every matched word, including plural and other
// simple variants, because the comparison uses the same stem as the scorer.
// tone: "match" for exact matches, "near" for synonyms, "opposite" for antonyms.
export default function HighlightedText({ text, matches = [], className, tone = "match" }) {
  const set = new Set((matches || []).map(matchKey).filter(Boolean));
  const parts = String(text || "").split(/(\s+)/);
  const tokenClass =
    tone === "near" ? "match-token match-token--near" : tone === "opposite" ? "match-token match-token--opposite" : "match-token";

  return (
    <p className={className}>
      {parts.map((part, index) => {
        const key = matchKey(part);
        if (key && set.has(key)) {
          return (
            <mark key={index} className={tokenClass}>
              {part}
            </mark>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </p>
  );
}