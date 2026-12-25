import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api/client";
import type { ScheduleWindow } from "@/lib/api/types";
import { capacityFor, capacityPerHour, CONSULT_PRESETS, expectedTime, perPatientMinutes } from "@/lib/api/slots";
import { useAuth } from "@/lib/auth";
import { Empty, ErrorText, inputCls, Loading, PageHeader, Panel, todayIso } from "@/components/portal/bits";

export const Route = createFileRoute("/portal/schedule")({ component: Schedule });
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function Schedule() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const doctors = useQuery({ queryKey: ["doctors"], queryFn: () => api.doctors() });
  const visibleDoctors = (doctors.data ?? []).filter((d) => user?.role !== "DOCTOR" || !user.doctorId || d.id === user.doctorId);
  const [doctorId, setDoctorId] = useState("");
  const activeDoctor = doctorId || visibleDoctors[0]?.id || "";
  const schedule = useQuery({ queryKey: ["schedule", activeDoctor], queryFn: () => api.schedule(activeDoctor), enabled: !!activeDoctor });
  const slots = useQuery({ queryKey: ["slots", activeDoctor], queryFn: () => api.slots(activeDoctor, todayIso(), todayIso()), enabled: !!activeDoctor });
  const [windows, setWindows] = useState<ScheduleWindow[]>([]);
  const [consultMins, setConsultMins] = useState(15);
  const [saved, setSaved] = useState(false);
  const activeDoctorObj = visibleDoctors.find((d) => d.id === activeDoctor);
  useEffect(() => { if (schedule.data) setWindows(schedule.data); }, [schedule.data]);
  useEffect(() => { if (activeDoctorObj) setConsultMins(activeDoctorObj.consultMins); }, [activeDoctor]); // eslint-disable-line
  const applyConsultMins = (mins: number) => { const m = Math.max(1, mins || 1); setSaved(false); setConsultMins(m); setWindows((w) => w.map((x) => ({ ...x, capacity: capacityFor(x.start, x.end, m) }))); };
  const save = useMutation({ mutationFn: () => api.saveSchedule(activeDoctor, windows, consultMins), onSuccess: () => { setSaved(true); void qc.invalidateQueries({ queryKey: ["schedule"] }); } });
  const updateSlot = useMutation({ mutationFn: ({ id, capacity, closed }: { id: string; capacity?: number; closed?: boolean }) => api.updateSlot(id, { capacity, closed }), onSuccess: () => void qc.invalidateQueries({ queryKey: ["slots"] }) });

  const patchWindow = (i: number, p: Partial<ScheduleWindow>) => { setSaved(false); setWindows((w) => w.map((x, j) => { if (j !== i) return x; const next = { ...x, ...p }; if (p.start || p.end) next.capacity = capacityFor(next.start, next.end, consultMins); return next; })); };
  return (
    <>
      <PageHeader title="Schedule & slots" sub="Weekly timings generate bookable WhatsApp windows automatically." />
      {doctors.isLoading ? <Loading /> : doctors.isError ? <ErrorText error={doctors.error} /> : (
        <div className="grid gap-5">
          <div className="flex flex-wrap gap-2">
            {visibleDoctors.map((d) => (
              <Button key={d.id} variant={d.id === activeDoctor ? "default" : "outline"} className="min-h-11" onClick={() => setDoctorId(d.id)}>{d.name}</Button>
            ))}
          </div>
          <Panel title="Consultation time per patient">
            <p className="mb-3 text-sm text-muted-foreground">How long {activeDoctorObj?.name ?? "the doctor"} takes per patient. Window capacity is derived from this: a 60-minute window at {consultMins} mins/patient holds {capacityFor("10:00", "11:00", consultMins)} patients ({capacityPerHour(consultMins)}/hour). Patients see an expected time by queue position, not a fixed slot.</p>
            <div className="flex flex-wrap items-center gap-2">
              {CONSULT_PRESETS.map((m) => <Button key={m} size="sm" variant={consultMins === m ? "default" : "outline"} className="min-h-10" onClick={() => applyConsultMins(m)}>{m} mins</Button>)}
              <label className="flex items-center gap-2 text-sm text-muted-foreground">Custom
                <Input type="number" min={1} max={120} value={consultMins} className="h-10 w-20" aria-label="Minutes per patient" onChange={(e) => applyConsultMins(Number(e.target.value))} /> mins/patient
              </label>
              <span className="text-sm text-muted-foreground">= {capacityPerHour(consultMins)} patients/hour</span>
            </div>
          </Panel>
          <Panel title="Today's windows" >
            {slots.isLoading ? <Loading /> : (slots.data ?? []).length === 0 ? <Empty text="No windows generated for today." /> : (
              <ul className="divide-y divide-border">
                {(slots.data ?? []).map((s) => (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div><p className="font-medium">{s.label}</p><p className="text-sm text-muted-foreground">{s.bookedCount}/{s.capacity} booked · {perPatientMinutes(s.start, s.end, s.capacity)} mins/patient{s.bookedCount < s.capacity ? ` · next patient expected ~${expectedTime(s.start, s.end, s.capacity, s.bookedCount + 1)}` : " · full"} · last queue expected ~{expectedTime(s.start, s.end, s.capacity, s.capacity)}{s.closed ? " · closed" : ""}</p></div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-muted-foreground">Capacity</label>
                      <Input type="number" min={s.bookedCount} defaultValue={s.capacity} className="h-10 w-20" aria-label={`Capacity ${s.label}`}
                        onBlur={(e) => { const v = Number(e.target.value); if (v !== s.capacity && v >= s.bookedCount) updateSlot.mutate({ id: s.id, capacity: v }); }} />
                      <Button size="sm" variant="outline" className="min-h-10" onClick={() => updateSlot.mutate({ id: s.id, closed: !s.closed })}>{s.closed ? "Reopen" : "Close"}</Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <Panel title="Weekly schedule" action={<Button size="sm" variant="outline" className="min-h-10" onClick={() => { setSaved(false); setWindows((w) => [...w, { id: `new-${Date.now()}`, dayOfWeek: 1, start: "10:00", end: "11:00", capacity: capacityFor("10:00", "11:00", consultMins) }]); }}><Plus className="size-4" />Add window</Button>}>
            {schedule.isLoading ? <Loading /> : windows.length === 0 ? <Empty text="No weekly windows yet. Add one to start generating slots." /> : (
              <div className="grid gap-2">
                {windows.map((w, i) => (
                  <div key={w.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 rounded-lg border border-border p-3 sm:grid-cols-[150px_1fr_1fr_110px_auto]">
                    <label className="grid gap-1 text-xs text-muted-foreground">Day
                      <select className={inputCls} value={w.dayOfWeek} onChange={(e) => patchWindow(i, { dayOfWeek: Number(e.target.value) })}>{DAYS.map((d, di) => <option key={d} value={di}>{d}</option>)}</select></label>
                    <label className="grid gap-1 text-xs text-muted-foreground">From<Input type="time" value={w.start} onChange={(e) => patchWindow(i, { start: e.target.value })} /></label>
                    <label className="grid gap-1 text-xs text-muted-foreground">To<Input type="time" value={w.end} onChange={(e) => patchWindow(i, { end: e.target.value })} /></label>
                    <label className="grid gap-1 text-xs text-muted-foreground">Capacity<Input type="number" min={1} value={w.capacity} onChange={(e) => patchWindow(i, { capacity: Number(e.target.value) })} /></label>
                    <p className="text-xs text-muted-foreground sm:col-span-4">{w.capacity} patients · {perPatientMinutes(w.start, w.end, w.capacity)} mins/patient · queue #1 expected ~{expectedTime(w.start, w.end, w.capacity, 1)}, last (#{w.capacity}) ~{expectedTime(w.start, w.end, w.capacity, w.capacity)}</p>
                    <Button size="icon" variant="ghost" className="min-h-11 text-destructive" aria-label="Remove window" onClick={() => { setSaved(false); setWindows((x) => x.filter((_, j) => j !== i)); }}><Trash2 className="size-4" /></Button>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button className="min-h-11" disabled={save.isPending} onClick={() => save.mutate()}>{save.isPending ? "Saving…" : "Save schedule"}</Button>
              {saved ? <span className="text-sm text-primary">Saved. Future windows will use this schedule.</span> : null}
              {save.isError ? <span className="text-sm text-destructive">Could not save. Check for overlapping windows.</span> : null}
            </div>
          </Panel>
        </div>
      )}
    </>
  );
}
