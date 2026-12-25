import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api/client";
import { Empty, ErrorText, Loading, PageHeader, Panel } from "@/components/portal/bits";

export const Route = createFileRoute("/portal/")({ component: Dashboard });

function Dashboard() {
  const q = useQuery({ queryKey: ["dashboard"], queryFn: () => api.dashboard() });
  return (
    <>
      <PageHeader title="Today at your clinic" sub={q.data ? new Date(`${q.data.date}T00:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : undefined} />
      {q.isLoading ? <Loading /> : q.isError ? <ErrorText error={q.error} /> : q.data ? (
        <div className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <Panel><p className="text-sm text-muted-foreground">Appointments today</p><p className="mt-1 text-3xl font-semibold tracking-tight">{q.data.totalToday}</p></Panel>
            <Panel><p className="text-sm text-muted-foreground">Confirmed</p><p className="mt-1 text-3xl font-semibold tracking-tight">{q.data.confirmed}</p></Panel>
            <Panel>
              <p className="text-sm text-muted-foreground">Patients waiting for a human</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">{q.data.waitingHandoffs}</p>
              {q.data.waitingHandoffs > 0 ? <Link to="/portal/handoffs" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">Open handoff inbox →</Link> : null}
            </Panel>
          </div>
          <Panel title="Doctors today">
            {q.data.doctors.length === 0 ? <Empty text="No doctors yet. Add them under Schedule & slots." /> : (
              <ul className="divide-y divide-border">
                {q.data.doctors.map(({ doctor, booked, capacity, available }) => (
                  <li key={doctor.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <div><p className="font-medium text-foreground">{doctor.name}</p><p className="text-sm text-muted-foreground">{doctor.specialisation}</p></div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm tabular-nums text-muted-foreground">{booked}/{capacity} booked</span>
                      <Badge variant={available ? "default" : "destructive"}>{available ? "Available" : "On leave"}</Badge>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      ) : null}
    </>
  );
}
