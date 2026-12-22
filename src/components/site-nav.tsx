import { Link } from "@tanstack/react-router";

const links = [
  { hash: "how-it-helps", label: "How It Helps" },
  { hash: "why", label: "Why This Project" },
  { hash: "vision", label: "Vision" },
  { hash: "who", label: "Who I Am" },
  { hash: "contact", label: "Contact" },
] as const;

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4">
        <Link
          to="/"
          className="text-base font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          Doctor Desk
        </Link>
        <nav
          aria-label="Main"
          className="-mx-5 flex gap-5 overflow-x-auto px-5 text-sm text-muted-foreground sm:mx-0 sm:gap-7 sm:px-0"
        >
          {links.map((l) => (
            <Link
              key={l.hash}
              to="/"
              hash={l.hash}
              className="relative shrink-0 py-1 whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
