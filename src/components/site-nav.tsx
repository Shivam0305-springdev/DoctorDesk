import { Link } from "@tanstack/react-router";

const links = [
  { hash: "how-it-helps", label: "How It Helps" },
  { hash: "why-ai", label: "Why AI" },
  { hash: "why", label: "Why This Project" },
  { hash: "vision", label: "Vision" },
  { hash: "who", label: "Who I Am" },
  { hash: "faq", label: "FAQ" },
] as const;

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-7 gap-y-2 px-5 py-3 sm:flex-nowrap sm:px-8 sm:py-4">
        <Link
          to="/"
          className="text-base font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          Doctor Desk
        </Link>
        <nav
          aria-label="Main"
          className="order-3 -mx-5 flex w-[calc(100%_+_2.5rem)] items-center gap-5 overflow-x-auto px-5 text-sm text-muted-foreground sm:order-2 sm:mx-0 sm:ml-auto sm:w-auto sm:px-0 lg:gap-7"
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
        <Link
          to="/"
          hash="contact"
          className="order-2 ml-auto shrink-0 rounded-full bg-foreground px-4 py-1.5 text-sm font-medium whitespace-nowrap text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-sm active:translate-y-0 sm:order-3 sm:ml-0"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
