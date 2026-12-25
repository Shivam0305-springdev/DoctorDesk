import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api/client";
import { useAuth } from "@/lib/auth";
import { Empty, ErrorText, Field, inputCls, Loading, PageHeader, Panel, todayIso } from "@/components/portal/bits";

export const Route = createFileRoute("/portal/unavailability")({ component: UnavailabilityPage });

function UnavailabilityPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const doctors = useQuery({ queryKey: ["doctors"], queryFn: () => api.doctors() });
  const list = useQuery({ queryKey: ["unavailability"], queryFn: () => api.unavailability() });
  const visibleDoctors = (doctors.data ?? []).filter((d) => user?.role !== "DOCTOR" || !user.doctorId || d.id === user.doctorId);
  const [doctorId, setDoctorId] = useState(""); const [date, setDate] = useState(todayIso());
  const [fullDay, setFullDay] = useState(true); const [start, setStart] = useState("17:00"); const [end, setEnd] = useState("18:00");
  const [reason, setReason] = useState(""); const [preview, setPreview] = useState<{ affectedWindows: number; names: string[] } | null>(null);
  const activeDoctor = doctorId || visibleDoctors[0]?.id || "";
  const input = () => ({ doctorId: activeDoctor, date, ...(fullDay ? {} : { start, end }) });
  const previewMut = useMutation({ mutationFn: () => api.previewUnavailability(input()), onSuccess: (p) => setPreview({ affectedWindows: p.affectedWindows, names: p.affectedAppointments.map((a) => `${a.patientName} (${a.windowLabel})`) }) });
  const create = useMutation({ mutationFn: () => api.createUnavailability({ ...input(), reason }), onSuccess: () => { setPreview(null); setReason(""); void qc.invalidateQueries({ queryKey: ["unavailability"] }); void qc.invalidateQueries({ queryKey: ["dashboard"] }); } });
  const remove = useMutation({ mutationFn: (id: string) => api.deleteUnavailability(id), onSuccess: () => void qc.invalidateQueries({ queryKey: ["unavailability"] }) });
  const submit = (e: FormEvent) => { e.preventDefault(); if (!preview) previewMut.mutate(); else create.mutate(); };

  return (
    <>
      <PageHeader title="Doctor leave" sub="Mark a doctor unavailable. Affected patients are shown before you confirm — nobody is silently cancelled." />
      <div className="grid gap-5">
        <Panel title="Mark unavailability">
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <Field label="Doctor"><select className={inputCls} value={activeDoctor} onChange={(e) => { setDoctorId(e.target.value); setPreview(null); }}>{visibleDoctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></Field>
            <Field label="Date"><Input type="date" required value={date} onChange={(e) => { setDate(e.target.value); setPreview(null); }} /></Field>
            <Field label="Duration"><select className={inputCls} value={fullDay ? "full" : "part"} onChange={(e) => { setFullDay(e.target.value === "full"); setPreview(null); }}><option value="full">Full day</option><option value="part">Part of day</option></select></Field>
            {!fullDay ? <div className="grid grid-cols-2 gap-3">
              <Field label="From"><Input type="time" value={start} onChange={(e) => { setStart(e.target.value); setPreview(null); }} /></Field>
              <Field label="To"><Input type="time" value={end} onChange={(e) => { setEnd(e.target.value); setPreview(null); }} /></Field>
            </div> : null}
            <Field label="Reason"><Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Conference, personal leave" /></Field>
            {preview ? (
              <div className="rounded-lg bg-accent px-4 py-3 text-sm leading-relaxed text-accent-foreground sm:col-span-2">
                <strong>{preview.affectedWindows} window(s)</strong> will close. {preview.names.length === 0 ? "No booked patients are affected." : <>These patients will be notified on WhatsApp with reschedule/cancel options: <strong>{preview.names.join(", ")}</strong>.</>}
              </div>
            ) : null}
            {previewMut.isError || create.isError ? <p className="text-sm text-destructive sm:col-span-2">Something went wrong. Please retry.</p> : null}
            <Button type="submit" className="min-h-11 sm:col-span-2" disabled={previewMut.isPending || create.isPending}>
              {preview ? (create.isPending ? "Confirming…" : "Confirm and notify patients") : previewMut.isPending ? "Checking impact…" : "Preview impact"}
            </Button>
          </form>
        </Panel>
        <Panel title="Upcoming unavailability">
          {list.isLoading ? <Loading /> : list.isError ? <ErrorText error={list.error} /> : (list.data ?? []).length === 0 ? <Empty text="No leave marked." /> : (
            <ul className="divide-y divide-border">
              {(list.data ?? []).map((u) => (
                <li key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div><p className="font-medium">{u.doctorName} · {u.date}{u.start ? ` ${u.start}–${u.end}` : " (full day)"}</p>
                  <p className="text-sm text-muted-foreground">{u.reason || "No reason given"} · {u.affectedAppointments} patient(s) affected</p></div>
                  <Button size="sm" variant="outline" className="min-h-10" onClick={() => remove.mutate(u.id)}>Revoke</Button>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
