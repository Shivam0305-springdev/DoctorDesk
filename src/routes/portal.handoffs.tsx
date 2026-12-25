import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api/client";
import { Empty, ErrorText, Loading, PageHeader, Panel } from "@/components/portal/bits";

export const Route = createFileRoute("/portal/handoffs")({ component: Handoffs });

function Handoffs() {
  const qc = useQueryClient();
  const list = useQuery({ queryKey: ["handoffs"], queryFn: () => api.handoffs(), refetchInterval: 30000 });
  const [selected, setSelected] = useState("");
  const active = (list.data ?? []).find((h) => h.id === selected) ?? (list.data ?? []).find((h) => h.status !== "RESOLVED");
  const messages = useQuery({ queryKey: ["handoff-messages", active?.id], queryFn: () => api.handoffMessages(active!.id), enabled: !!active });
  const [reply, setReply] = useState("");
  const refresh = () => { void qc.invalidateQueries({ queryKey: ["handoffs"] }); void qc.invalidateQueries({ queryKey: ["handoff-messages"] }); void qc.invalidateQueries({ queryKey: ["dashboard"] }); };
  const send = useMutation({ mutationFn: () => api.replyHandoff(active!.id, reply.trim()), onSuccess: () => { setReply(""); refresh(); } });
  const resolve = useMutation({ mutationFn: () => api.resolveHandoff(active!.id), onSuccess: refresh });
  const submit = (e: FormEvent) => { e.preventDefault(); if (reply.trim()) send.mutate(); };

  return (
    <>
      <PageHeader title="Handoff inbox" sub="Patients the assistant couldn't help. Reply here on WhatsApp, then return them to the bot." />
      {list.isLoading ? <Loading /> : list.isError ? <ErrorText error={list.error} /> : (
        <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
          <Panel title="Waiting patients">
            {(list.data ?? []).filter((h) => h.status !== "RESOLVED").length === 0 ? <Empty text="Nobody is waiting. The bot has it covered." /> : (
              <ul className="grid gap-1">
                {(list.data ?? []).filter((h) => h.status !== "RESOLVED").map((h) => (
                  <li key={h.id}>
                    <button type="button" onClick={() => setSelected(h.id)} className={`grid w-full gap-0.5 rounded-lg px-3 py-2.5 text-left transition-colors ${active?.id === h.id ? "bg-accent text-accent-foreground" : "hover:bg-accent"}`}>
                      <span className="flex items-center justify-between gap-2"><span className="font-medium">{h.patientName}</span>{h.unread > 0 ? <Badge>{h.unread} new</Badge> : <Badge variant="secondary">{h.status === "WAITING" ? "Waiting" : "In progress"}</Badge>}</span>
                      <span className="truncate text-sm text-muted-foreground">{h.lastMessage}</span>
                      <span className="text-xs text-muted-foreground">{h.patientPhone} · since {new Date(h.waitingSince).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <Panel title={active ? `${active.patientName} · ${active.patientPhone}` : "Conversation"}
            action={active ? <Button size="sm" variant="outline" className="min-h-10" disabled={resolve.isPending} onClick={() => resolve.mutate()}>Resolve & return to bot</Button> : null}>
            {!active ? <Empty text="Select a patient to see the conversation." /> : (
              <div className="grid gap-4">
                <div className="grid gap-2">
                  {messages.isLoading ? <Loading /> : (messages.data ?? []).map((m) => (
                    <div key={m.id} className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.direction === "IN" ? "justify-self-start bg-accent text-accent-foreground" : "justify-self-end bg-primary text-primary-foreground"}`}>
                      {m.body}
                      <span className="mt-1 block text-[11px] opacity-70">{new Date(m.at).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</span>
                    </div>
                  ))}
                </div>
                <form onSubmit={submit} className="grid gap-2">
                  <Textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Reply on WhatsApp…" rows={3} aria-label="Reply" />
                  <Button type="submit" className="min-h-11 justify-self-end" disabled={send.isPending || !reply.trim()}>{send.isPending ? "Sending…" : "Send reply"}</Button>
                </form>
              </div>
            )}
          </Panel>
        </div>
      )}
    </>
  );
}
