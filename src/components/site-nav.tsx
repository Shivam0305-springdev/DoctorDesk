import { Link } from "@tanstack/react-router";

const links = [
  { hash: "how-it-helps", label: "How It Helps" },
  { hash: "why", label: "Why This Project" },
  { hash: "vision", label: "Vision" },
  { hash: "who", label: "Who I Am" },
] as const;

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4">
        <Link to="/" className="text-base font-semibold tracking-tight text-foreground">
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
              className="shrink-0 whitespace-nowrap transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
