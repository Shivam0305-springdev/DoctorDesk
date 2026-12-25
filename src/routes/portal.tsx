import { createFileRoute, Link, Outlet, redirect, useNavigate, useRouterState } from "@tanstack/react-router";
import { CalendarDays, CalendarOff, Clock, Inbox, LayoutDashboard, LogOut, Settings, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DEMO_MODE } from "@/lib/api/client";
import { isLoggedIn, useAuth } from "@/lib/auth";

export const Route = createFileRoute("/portal")({
  beforeLoad: () => { if (!isLoggedIn()) throw redirect({ to: "/login" }); },
  head: () => ({ meta: [{ title: "Clinic portal — Doctor Desk" }] }),
  component: PortalLayout,
});

const nav = [
  { to: "/portal", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/portal/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/portal/schedule", label: "Schedule & slots", icon: Clock },
  { to: "/portal/unavailability", label: "Doctor leave", icon: CalendarOff },
  { to: "/portal/handoffs", label: "Handoffs", icon: Inbox },
  { to: "/portal/patients", label: "Patients", icon: Users },
  { to: "/portal/settings", label: "Clinic settings", icon: Settings },
] as const;

function PortalLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-base font-semibold tracking-tight text-foreground">{user?.clinicName ?? "Clinic portal"}</p>
          {DEMO_MODE ? <Badge variant="secondary">Demo data</Badge> : null}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{user ? `${user.name} · ${user.role.charAt(0)}${user.role.slice(1).toLowerCase()}` : ""}</p>
        <nav aria-label="Portal" className="mt-5 flex gap-1 overflow-x-auto pb-1 lg:grid lg:overflow-visible">
          {nav.map((item) => {
            const active = "exact" in item && item.exact ? pathname === item.to : pathname.startsWith(item.to);
            return (
              <Link key={item.to} to={item.to} className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg px-3 text-sm transition-colors ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}>
                <item.icon className="size-4" aria-hidden="true" />{item.label}
              </Link>
            );
          })}
          <button type="button" onClick={async () => { await logout(); await navigate({ to: "/login" }); }} className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg px-3 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
            <LogOut className="size-4" aria-hidden="true" />Log out
          </button>
        </nav>
      </aside>
      <section className="min-w-0"><Outlet /></section>
    </div>
  );
}
