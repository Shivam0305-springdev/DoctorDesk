import { Check, CheckCheck } from "lucide-react";
import type { ReactNode } from "react";

function Bubble({
  side,
  children,
  time,
  delay,
}: {
  side: "in" | "out";
  children: ReactNode;
  time: string;
  delay: number;
}) {
  const out = side === "out";
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={"animate-fade-up flex " + (out ? "justify-end" : "justify-start")}
    >
      <div
        className={
          "max-w-[82%] rounded-lg px-3 py-2 text-[13px] leading-snug shadow-xs " +
          (out
            ? "rounded-tr-xs bg-chat-out text-chat-out-foreground"
            : "rounded-tl-xs bg-card text-card-foreground")
        }
      >
        {children}
        <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-muted-foreground">
          {time}
          {out ? <CheckCheck className="size-3 text-primary" aria-hidden="true" /> : null}
        </span>
      </div>
    </div>
  );
}

const windows = ["10:00 – 11:00 AM", "11:00 AM – 12:00 PM", "5:00 – 6:00 PM"];

export function ChatPreview() {
  return (
    <div
      role="img"
      aria-label="Example WhatsApp chat: a patient taps the 10:00 to 11:00 AM time window, gets a booking confirmation, then asks if they can bring their mom."
      className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-chat-surface"
    >
      <div className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 text-xs font-semibold">
          DD
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">Your Clinic</p>
          <p className="flex items-center gap-1.5 text-[11px] opacity-80">
            <span className="size-1.5 rounded-full bg-primary-foreground motion-safe:animate-pulse" />
            online
          </p>
        </div>
      </div>

      <div className="space-y-2.5 px-3 py-4">
        <div style={{ animationDelay: "500ms" }} className="animate-fade-up flex justify-start">
          <div className="max-w-[82%] overflow-hidden rounded-lg rounded-tl-xs bg-card text-[13px] leading-snug text-card-foreground shadow-xs">
            <p className="px-3 pt-2">Hello! Which time window works for your visit tomorrow?</p>
            <p className="px-3 pb-2 text-right text-[10px] text-muted-foreground">9:02 AM</p>
            <div className="border-t border-border">
              {windows.map((w, i) => (
                <div
                  key={w}
                  className={
                    "flex items-center justify-center gap-1.5 border-b border-border px-3 py-2 text-center text-[13px] font-medium last:border-b-0 " +
                    (i === 0 ? "bg-accent text-accent-foreground" : "text-primary")
                  }
                >
                  {i === 0 ? <Check className="size-3.5" aria-hidden="true" /> : null}
                  {w}
                </div>
              ))}
            </div>
          </div>
        </div>

        <Bubble side="out" time="9:03 AM" delay={1100}>
          10:00 – 11:00 AM
        </Bubble>
        <Bubble side="in" time="9:03 AM" delay={1700}>
          Booked. You're expected between 10:00 and 11:00 AM tomorrow.
        </Bubble>
        <Bubble side="out" time="9:04 AM" delay={2500}>
          Can I bring my mom?
        </Bubble>
        <Bubble side="in" time="9:04 AM" delay={3100}>
          Of course. One family member is welcome to come along with you.
        </Bubble>
      </div>
    </div>
  );
}
