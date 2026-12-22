import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 Doctor Desk. All rights reserved. Built by Shivam Rao in Pune, India.</p>
        <Link
          to="/privacy-policy"
          className="shrink-0 text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
        >
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
