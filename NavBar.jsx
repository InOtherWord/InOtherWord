import { Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/play", label: "Daily Challenge" },
  { to: "/practice", label: "Practice" },
  { to: "/leaderboard", label: "Leaderboards" },
  { to: "/profile", label: "Profile" },
];

export default function NavBar() {
  const { user, isAuthenticated, isLoadingAuth, logout, navigateToLogin } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const linkClass = "rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:text-foreground";

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#070b16]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary font-display text-lg leading-none text-primary-foreground">
            W
          </span>
          <span className="font-display text-xl leading-none tracking-tight text-foreground">
            In Other <span className="italic gold-text">Words</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={linkClass}
              activeProps={{ className: cn(linkClass, "bg-white/5 text-foreground") }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isLoadingAuth ? (
            <div className="h-9 w-24 animate-pulse rounded-full bg-white/5" />
          ) : isAuthenticated ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-sm text-foreground transition hover:border-primary/40"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-[0.65rem] font-bold uppercase text-primary">
                  {(user?.full_name || user?.email || "?").slice(0, 1)}
                </span>
                <span className="max-w-[9rem] truncate">{user?.full_name || user?.email}</span>
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  router.navigate({ to: "/" });
                }}
                className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:text-foreground"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => navigateToLogin()}
                className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:text-foreground"
              >
                Log in
              </button>
              <Link
                to="/register"
                className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
              >
                Create account
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-foreground md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm text-muted-foreground"
                activeProps={{ className: "rounded-lg px-2 py-2.5 text-sm text-foreground" }}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-2 border-t border-white/5 pt-3">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={async () => {
                  setOpen(false);
                  await logout();
                  router.navigate({ to: "/" });
                }}
                className="rounded-full border border-white/10 py-2 text-sm text-foreground"
              >
                Sign out
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigateToLogin();
                  }}
                  className="rounded-full border border-white/10 py-2 text-sm text-foreground"
                >
                  Log in
                </button>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-primary py-2 text-center text-sm font-semibold text-primary-foreground"
                >
                  Create account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}