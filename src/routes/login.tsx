import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DEMO_MODE } from "@/lib/api/client";
import { useAuth } from "@/lib/auth";
import { Field, Panel } from "@/components/portal/bits";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Clinic login — Doctor Desk" }] }),
  component: Login,
});

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try { await login(email.trim(), password); await navigate({ to: "/portal" }); }
    catch (err) { setError(err instanceof Error ? err.message : "Login failed. Check your email and password."); }
    finally { setBusy(false); }
  }
  return (
    <div className="mx-auto flex max-w-md flex-col px-5 py-16 sm:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">Doctor Desk</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Clinic login</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">For clinic reception, doctors and admins. Manage appointments, slots and patient handoffs.</p>
      <div className="mt-8">
        <Panel>
          <form onSubmit={submit} className="grid gap-4">
            <Field label="Email"><Input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="reception@yourclinic.in" /></Field>
            <Field label="Password"><Input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            <Button type="submit" disabled={busy} className="min-h-11 w-full">{busy ? "Signing in…" : "Sign in"}</Button>
            {DEMO_MODE ? <p className="rounded-lg bg-accent px-3 py-2 text-xs leading-relaxed text-accent-foreground">Demo mode: use any email and password. Try <strong>reception@demo.in</strong>, <strong>doctor@demo.in</strong> or <strong>admin@demo.in</strong> to see each role.</p> : null}
          </form>
        </Panel>
      </div>
      <Link to="/" className="mt-6 text-sm text-muted-foreground transition-colors hover:text-foreground">← Back to Doctor Desk home</Link>
    </div>
  );
}
