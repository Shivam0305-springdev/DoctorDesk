import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { hash: "how-it-helps", label: "How It Helps" },
  { hash: "why-ai", label: "Why AI" },
  { hash: "why", label: "Why This Project" },
  { hash: "vision", label: "Vision" },
  { hash: "who", label: "Who I Am" },
  { hash: "faq", label: "FAQ" },
] as const;

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-2 sm:px-8 md:py-3">
        <Link
          to="/"
          className="flex min-h-11 items-center text-base font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
          onClick={() => setMenuOpen(false)}
        >
          Doctor Desk
        </Link>

        <nav
          aria-label="Main"
          className="ml-auto hidden items-center gap-7 text-sm text-muted-foreground lg:flex"
        >
          {links.map((l) => (
            <Link
              key={l.hash}
              to="/"
              hash={l.hash}
              className="relative flex min-h-11 items-center whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/login"
          className="ml-auto flex min-h-11 shrink-0 items-center rounded-full border border-border px-4 text-sm font-medium whitespace-nowrap text-foreground transition-colors hover:bg-accent lg:ml-0"
          onClick={() => setMenuOpen(false)}
        >
          Clinic login
        </Link>

        <Link
          to="/"
          hash="contact"
          className="flex min-h-11 shrink-0 items-center rounded-full bg-foreground px-4 text-sm font-medium whitespace-nowrap text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-sm active:translate-y-0 lg:ml-0"
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-navigation" : undefined}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent lg:hidden"
        >
          {menuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border bg-background px-5 py-3 lg:hidden"
        >
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-1">
            {links.map((l) => (
              <Link
                key={l.hash}
                to="/"
                hash={l.hash}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
