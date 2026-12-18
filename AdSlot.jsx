import { cn } from "@/lib/utils";

/**
 * Reserved advertising space. The empty container carries the slot id and the
 * `ad-slot` class, so an ad script (AdSense or otherwise) can target it later
 * without touching any game logic. Placeholder styling is dropped as soon as
 * the container has content.
 */
export default function AdSlot({ id, label, format = "horizontal", className }) {
  return (
    <div
      id={id}
      data-ad-slot={id}
      aria-hidden="true"
      className={cn("ad-slot", format === "vertical" ? "ad-slot--vertical" : "ad-slot--horizontal", className)}
    >
      <div className="ad-slot__inner">
        <span className="ad-slot__tag">Advertisement</span>
        <span className="ad-slot__label">{label}</span>
      </div>
    </div>
  );
}