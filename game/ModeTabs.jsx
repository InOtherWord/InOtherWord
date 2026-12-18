import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "daily", to: "/play", label: "Daily challenge" },
  { id: "unlimited", to: "/practice", label: "Unlimited" },
];

export default function ModeTabs({ active }) {
  return (
    <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1">
      {TABS.map((tab) => (
        <Link
          key={tab.id}
          to={tab.to}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-semibold transition",
            tab.id === active
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}