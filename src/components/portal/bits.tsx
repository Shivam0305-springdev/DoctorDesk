import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import type { AppointmentStatus } from "@/lib/api/types";

export function PageHeader({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        {sub ? <p className="mt-1 text-sm text-muted-foreground">{sub}</p> : null}
      </div>
      {action}
    </div>
  );
}
export function Panel({ title, children, action }: { title?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <Card className="rounded-xl border-border bg-card shadow-none">
      {title ? <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3"><CardTitle className="text-base font-semibold">{title}</CardTitle>{action}</CardHeader> : null}
      <CardContent className={title ? "" : "pt-6"}>{children}</CardContent>
    </Card>
  );
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className="grid gap-1.5"><Label className="text-sm text-foreground">{label}</Label>{children}</div>;
}
const statusVariant: Record<AppointmentStatus, "default" | "secondary" | "destructive" | "outline"> = {
  BOOKED_EXPECTED: "secondary", CONFIRMED: "default", COMPLETED: "outline", NO_SHOW: "destructive", CANCELLED: "destructive", RESCHEDULE_REQUIRED: "destructive",
};
export const statusLabel: Record<AppointmentStatus, string> = {
  BOOKED_EXPECTED: "Booked", CONFIRMED: "Confirmed", COMPLETED: "Completed", NO_SHOW: "No-show", CANCELLED: "Cancelled", RESCHEDULE_REQUIRED: "Reschedule needed",
};
export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return <Badge variant={statusVariant[status]}>{statusLabel[status]}</Badge>;
}
export function Empty({ text }: { text: string }) {
  return <p className="py-8 text-center text-sm text-muted-foreground">{text}</p>;
}
export function Loading() { return <p className="py-8 text-center text-sm text-muted-foreground">Loading…</p>; }
export function ErrorText({ error }: { error: unknown }) {
  return error ? <p className="py-4 text-sm text-destructive">{error instanceof Error ? error.message : "Something went wrong."}</p> : null;
}
export const todayIso = () => new Date().toISOString().slice(0, 10);
export const inputCls = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring";
