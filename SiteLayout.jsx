import { Link } from "@tanstack/react-router";
import NavBar from "@/components/NavBar";
import AdSlot from "@/components/AdSlot";

export default function SiteLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />

      <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6">
        <AdSlot id="ad-header" label="Header banner" />
      </div>

      <main className="flex-1">{children}</main>

      <div className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
        <AdSlot id="ad-footer" label="Footer banner" />
      </div>

      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <span>
            <span className="font-display text-sm text-foreground">In Other Words</span> · seven words a day, one guess each
          </span>
          <div className="flex items-center gap-4">
            <Link to="/play" className="transition hover:text-foreground">
              Play
            </Link>
            <Link to="/leaderboard" className="transition hover:text-foreground">
              Leaderboards
            </Link>
            <span>Definitions from dictionaryapi.dev</span>
          </div>
        </div>
      </footer>
    </div>
  );
}