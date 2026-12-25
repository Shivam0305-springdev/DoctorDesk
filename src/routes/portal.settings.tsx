import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api/client";
import type { ClinicProfile } from "@/lib/api/types";
import { useAuth } from "@/lib/auth";
import { ErrorText, Field, Loading, PageHeader, Panel } from "@/components/portal/bits";

export const Route = createFileRoute("/portal/settings")({ component: SettingsPage });

function SettingsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["clinic"], queryFn: () => api.clinic() });
  const [form, setForm] = useState<ClinicProfile | null>(null);
  const [saved, setSaved] = useState(false);
  useEffect(() => { if (q.data) setForm(q.data); }, [q.data]);
  const save = useMutation({ mutationFn: () => api.saveClinic(form!), onSuccess: () => { setSaved(true); void qc.invalidateQueries({ queryKey: ["clinic"] }); } });
  const readOnly = user?.role === "DOCTOR";
  const set = (p: Partial<ClinicProfile>) => { setSaved(false); setForm((f) => (f ? { ...f, ...p } : f)); };
  const submit = (e: FormEvent) => { e.preventDefault(); if (form && !readOnly) save.mutate(); };

  return (
    <>
      <PageHeader title="Clinic settings" sub="These details power patient answers on WhatsApp. Edits apply without a deploy." />
      {q.isLoading || !form ? <Loading /> : q.isError ? <ErrorText error={q.error} /> : (
        <form onSubmit={submit} className="grid gap-5">
          <Panel title="Clinic profile">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Clinic name"><Input required disabled={readOnly} value={form.name} onChange={(e) => set({ name: e.target.value })} /></Field>
              <Field label="City"><Input disabled={readOnly} value={form.city} onChange={(e) => set({ city: e.target.value })} /></Field>
              <Field label="Address"><Input disabled={readOnly} value={form.address} onChange={(e) => set({ address: e.target.value })} /></Field>
              <Field label="Phone"><Input disabled={readOnly} value={form.phone} onChange={(e) => set({ phone: e.target.value })} /></Field>
              <Field label="Consultation fee"><Input disabled={readOnly} value={form.fee} onChange={(e) => set({ fee: e.target.value })} /></Field>
              <Field label="Default minutes per patient"><Input type="number" min={1} max={120} disabled={readOnly} value={form.slotDurationMins} onChange={(e) => set({ slotDurationMins: Number(e.target.value) })} /></Field>
              <Field label="Timezone"><Input disabled value={form.timezone} /></Field>
              <p className="text-sm text-muted-foreground sm:col-span-2">Clinic default slot duration. Each doctor can override it on Schedule &amp; slots; window capacity = window minutes ÷ minutes per patient.</p>
              <div className="sm:col-span-2"><Field label="Services"><Textarea disabled={readOnly} value={form.services} onChange={(e) => set({ services: e.target.value })} rows={2} /></Field></div>
            </div>
          </Panel>
          <Panel title="Patient FAQs" action={!readOnly ? <Button type="button" size="sm" variant="outline" className="min-h-10" onClick={() => set({ faqs: [...form.faqs, { q: "", a: "" }] })}><Plus className="size-4" />Add FAQ</Button> : null}>
            <div className="grid gap-4">
              {form.faqs.map((f, i) => (
                <div key={i} className="grid gap-2 rounded-lg border border-border p-3">
                  <div className="flex items-center gap-2">
                    <Input disabled={readOnly} value={f.q} placeholder="Question patients ask" aria-label="FAQ question" onChange={(e) => set({ faqs: form.faqs.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)) })} />
                    {!readOnly ? <Button type="button" size="icon" variant="ghost" className="min-h-11 shrink-0 text-destructive" aria-label="Remove FAQ" onClick={() => set({ faqs: form.faqs.filter((_, j) => j !== i) })}><Trash2 className="size-4" /></Button> : null}
                  </div>
                  <Textarea disabled={readOnly} value={f.a} placeholder="Answer" aria-label="FAQ answer" rows={2} onChange={(e) => set({ faqs: form.faqs.map((x, j) => (j === i ? { ...x, a: e.target.value } : x)) })} />
                </div>
              ))}
            </div>
          </Panel>
          {readOnly ? <p className="text-sm text-muted-foreground">Doctors can view clinic settings; reception or admin can edit.</p> : (
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" className="min-h-11" disabled={save.isPending}>{save.isPending ? "Saving…" : "Save settings"}</Button>
              {saved ? <span className="text-sm text-primary">Saved.</span> : null}
              {save.isError ? <span className="text-sm text-destructive">Could not save.</span> : null}
            </div>
          )}
        </form>
      )}
    </>
  );
}
