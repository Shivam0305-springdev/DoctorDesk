import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api/client";
import type { AppointmentStatus } from "@/lib/api/types";
import { expectedTime, perPatientMinutes } from "@/lib/api/slots";
import { useAuth } from "@/lib/auth";
import { Empty, ErrorText, Field, inputCls, Loading, PageHeader, Panel, StatusBadge, todayIso } from "@/components/portal/bits";

export const Route = createFileRoute("/portal/appointments")({ component: Appointments });

function Appointments() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [date, setDate] = useState(todayIso());
  const [search, setSearch] = useState("");
  const [showWalkIn, setShowWalkIn] = useState(false);
  const q = useQuery({ queryKey: ["appointments", date, search], queryFn: () => api.appointments(date, search) });
  const doctors = useQuery({ queryKey: ["doctors"], queryFn: () => api.doctors() });
  const invalidate = () => { void qc.invalidateQueries({ queryKey: ["appointments"] }); void qc.invalidateQueries({ queryKey: ["dashboard"] }); };
  const setStatus = useMutation({ mutationFn: ({ id, status }: { id: string; status: AppointmentStatus }) => api.setAppointmentStatus(id, status), onSuccess: invalidate });

  const visible = (q.data ?? []).filter((a) => user?.role !== "DOCTOR" || !user.doctorId || a.doctorId === user.doctorId);
  const byDoctor = new Map<string, typeof visible>();
  for (const a of visible) byDoctor.set(a.doctorName, [...(byDoctor.get(a.doctorName) ?? []), a]);

  return (
    <>
      <PageHeader title="Appointments" sub="Run the day: confirm arrivals, mark no-shows, add walk-ins."
        action={<Button className="min-h-11" onClick={() => setShowWalkIn((v) => !v)}>{showWalkIn ? "Close" : "Add walk-in"}</Button>} />
      <div className="mb-5 grid gap-3 sm:grid-cols-[180px_minmax(0,1fr)]">
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date" className="h-11" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patient name or phone…" aria-label="Search" className="h-11" />
      </div>
      {showWalkIn ? <WalkInForm doctors={doctors.data ?? []} onDone={() => { setShowWalkIn(false); invalidate(); }} /> : null}
      {q.isLoading ? <Loading /> : q.isError ? <ErrorText error={q.error} /> : visible.length === 0 ? <Panel><Empty text="No appointments for this day." /></Panel> : (
        <div className="grid gap-5">
          {[...byDoctor.entries()].map(([doctorName, list]) => (
            <Panel key={doctorName} title={doctorName}>
              <ul className="divide-y divide-border">
                {list.map((a) => (
                  <li key={a.id} className="grid gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                    <div>
                      <p className="font-medium text-foreground">#{a.queuePosition} {a.patientName} <span className="ml-1 text-sm font-normal text-muted-foreground">{a.windowLabel}</span></p>
                      <p className="text-sm text-muted-foreground">{a.patientPhone} · {a.source === "WHATSAPP" ? "WhatsApp" : a.source === "WALK_IN" ? "Walk-in" : "Portal"} · {a.expectedTimeNote}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={a.status} />
                      {a.status === "BOOKED_EXPECTED" ? <Button size="sm" className="min-h-9" onClick={() => setStatus.mutate({ id: a.id, status: "CONFIRMED" })}>Confirm</Button> : null}
                      {a.status === "CONFIRMED" ? <Button size="sm" className="min-h-9" onClick={() => setStatus.mutate({ id: a.id, status: "COMPLETED" })}>Complete</Button> : null}
                      {a.status === "BOOKED_EXPECTED" || a.status === "CONFIRMED" ? <>
                        <Button size="sm" variant="outline" className="min-h-9" onClick={() => setStatus.mutate({ id: a.id, status: "NO_SHOW" })}>No-show</Button>
                        <Button size="sm" variant="ghost" className="min-h-9 text-destructive" onClick={() => setStatus.mutate({ id: a.id, status: "CANCELLED" })}>Cancel</Button>
                      </> : null}
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>
      )}
    </>
  );
}

function WalkInForm({ doctors, onDone }: { doctors: { id: string; name: string }[]; onDone: () => void }) {
  const [name, setName] = useState(""); const [phone, setPhone] = useState("");
  const [doctorId, setDoctorId] = useState(doctors[0]?.id ?? ""); const [slotId, setSlotId] = useState("");
  const [error, setError] = useState("");
  const slots = useQuery({ queryKey: ["slots", doctorId], queryFn: () => api.slots(doctorId, todayIso(), todayIso()), enabled: !!doctorId });
  const create = useMutation({ mutationFn: () => api.walkIn({ patientName: name, patientPhone: phone, doctorId, slotId: slotId || slots.data?.[0]?.id || "" }), onSuccess: onDone, onError: (e) => setError(e instanceof Error ? e.message : "Could not add walk-in.") });
  const submit = (e: FormEvent) => { e.preventDefault(); create.mutate(); };
  return (
    <Panel title="Add walk-in patient">
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Patient name"><Input required value={name} onChange={(e) => setName(e.target.value)} /></Field>
        <Field label="Phone"><Input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 …" /></Field>
        <Field label="Doctor"><select className={inputCls} value={doctorId} onChange={(e) => { setDoctorId(e.target.value); setSlotId(""); }}>{doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></Field>
        <Field label="Time window"><select className={inputCls} value={slotId} onChange={(e) => setSlotId(e.target.value)}>
          {(slots.data ?? []).map((s) => <option key={s.id} value={s.id} disabled={s.closed || s.bookedCount >= s.capacity}>{s.label} ({s.bookedCount}/{s.capacity}{s.bookedCount >= s.capacity ? " full" : `, next #${s.bookedCount + 1} expected ~${expectedTime(s.start, s.end, s.capacity, s.bookedCount + 1)}`})</option>)}
        </select></Field>
        {(() => { const s = (slots.data ?? []).find((x) => x.id === (slotId || slots.data?.[0]?.id)); return s && s.bookedCount < s.capacity ? <p className="text-sm text-muted-foreground sm:col-span-2">Queue #{s.bookedCount + 1} of {s.capacity} · {perPatientMinutes(s.start, s.end, s.capacity)} mins/patient · expected ~{expectedTime(s.start, s.end, s.capacity, s.bookedCount + 1)} (subject to queue)</p> : null; })()}
        {error ? <p className="text-sm text-destructive sm:col-span-2">{error}</p> : null}
        <Button type="submit" disabled={create.isPending} className="min-h-11 sm:col-span-2">{create.isPending ? "Adding…" : "Book walk-in"}</Button>
      </form>
    </Panel>
  );
}
