import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api/client";
import { Empty, ErrorText, Loading, PageHeader, Panel, StatusBadge } from "@/components/portal/bits";

export const Route = createFileRoute("/portal/patients")({ component: Patients });

function Patients() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("");
  const list = useQuery({ queryKey: ["patients", search], queryFn: () => api.patients(search) });
  const history = useQuery({ queryKey: ["patient-history", selected], queryFn: () => api.patientHistory(selected), enabled: !!selected });
  const active = (list.data ?? []).find((p) => p.id === selected);
  return (
    <>
      <PageHeader title="Patients" sub="Search by name or phone. Names show how they were captured." />
      <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patients…" aria-label="Search patients" className="mb-5 h-11" />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Directory">
          {list.isLoading ? <Loading /> : list.isError ? <ErrorText error={list.error} /> : (list.data ?? []).length === 0 ? <Empty text="No patients match." /> : (
            <ul className="divide-y divide-border">
              {(list.data ?? []).map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => setSelected(p.id)} className={`grid w-full gap-0.5 rounded-lg px-3 py-3 text-left transition-colors ${selected === p.id ? "bg-accent" : "hover:bg-accent"}`}>
                    <span className="flex flex-wrap items-center gap-2"><span className="font-medium">{p.name}</span>
                      <Badge variant="outline">{p.nameSource === "PATIENT_CONFIRMED" ? "Name confirmed" : p.nameSource === "STAFF_ENTERED" ? "Staff entered" : "WhatsApp profile"}</Badge>
                      {p.optedOut ? <Badge variant="destructive">Opted out</Badge> : null}</span>
                    <span className="text-sm text-muted-foreground">{p.phone} · {p.visits} visit(s){p.lastVisit ? ` · last ${p.lastVisit}` : ""}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title={active ? `${active.name} — history` : "History"}>
          {!active ? <Empty text="Select a patient to see appointment history." /> : history.isLoading ? <Loading /> : (history.data ?? []).length === 0 ? <Empty text="No appointments yet." /> : (
            <ul className="divide-y divide-border">
              {(history.data ?? []).map((a) => (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div><p className="font-medium">{a.date} · {a.windowLabel}</p><p className="text-sm text-muted-foreground">{a.doctorName}</p></div>
                  <StatusBadge status={a.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
