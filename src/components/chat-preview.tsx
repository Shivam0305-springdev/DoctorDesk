import { Check, CheckCheck, Pause, Play } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

// The conversation plays in steps: 0 is an empty chat, LAST_STEP shows every message.
// Each entry is how long the chat stays on that step before moving to the next one.
const STEP_DELAYS = [1000, 1400, 900, 1500, 1100, 3500];
const LAST_STEP = STEP_DELAYS.length - 1;

function Reveal({
  shown,
  side,
  children,
}: {
  shown: boolean;
  side: "in" | "out";
  children: ReactNode;
}) {
  return (
    <div
      className={
        "flex transition-all duration-500 ease-out " +
        (side === "out" ? "justify-end " : "justify-start ") +
        (shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")
      }
    >
      {children}
    </div>
  );
}

function Bubble({
  side,
  children,
  time,
  shown,
}: {
  side: "in" | "out";
  children: ReactNode;
  time: string;
  shown: boolean;
}) {
  const out = side === "out";
  return (
    <Reveal shown={shown} side={side}>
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
    </Reveal>
  );
}

const windows = ["10:00 – 11:00 AM", "11:00 AM – 12:00 PM", "5:00 – 6:00 PM"];

export function ChatPreview() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(LAST_STEP);
    } else {
      setPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(
      () => setStep((s) => (s + 1) % STEP_DELAYS.length),
      STEP_DELAYS[step] ?? 1000,
    );
    return () => clearTimeout(id);
  }, [playing, step]);

  const tapped = step >= 2;

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        role="img"
        aria-label="Example WhatsApp chat: a patient taps the 10:00 to 11:00 AM time window, gets a booking confirmation, then asks if they can bring their mom."
        className="overflow-hidden rounded-2xl border border-border bg-chat-surface"
      >
        <div className="flex items-center gap-3 bg-primary px-4 py-3 pr-14 text-primary-foreground">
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
          <Reveal shown={step >= 1} side="in">
            <div className="max-w-[82%] overflow-hidden rounded-lg rounded-tl-xs bg-card text-[13px] leading-snug text-card-foreground shadow-xs">
              <p className="px-3 pt-2">Hello! Which time window works for your visit tomorrow?</p>
              <p className="px-3 pb-2 text-right text-[10px] text-muted-foreground">9:02 AM</p>
              <div className="border-t border-border">
                {windows.map((w, i) => {
                  const selected = i === 0 && tapped;
                  return (
                    <div
                      key={w}
                      className={
                        "flex items-center justify-center gap-1.5 border-b border-border px-3 py-2 text-center text-[13px] font-medium transition-colors duration-300 last:border-b-0 " +
                        (selected ? "bg-accent text-accent-foreground" : "text-primary")
                      }
                    >
                      {selected ? <Check className="size-3.5" aria-hidden="true" /> : null}
                      {w}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Bubble side="out" time="9:03 AM" shown={step >= 2}>
            10:00 – 11:00 AM
          </Bubble>
          <Bubble side="in" time="9:03 AM" shown={step >= 3}>
            Booked. You're expected between 10:00 and 11:00 AM tomorrow.
          </Bubble>
          <Bubble side="out" time="9:04 AM" shown={step >= 4}>
            Can I bring my mom?
          </Bubble>
          <Bubble side="in" time="9:04 AM" shown={step >= 5}>
            Of course. One family member is welcome to come along with you.
          </Bubble>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause chat demo" : "Play chat demo"}
        className="absolute top-3.5 right-3 flex size-8 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground transition-colors hover:bg-primary-foreground/30 focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:outline-hidden"
      >
        {playing ? (
          <Pause className="size-3.5" aria-hidden="true" />
        ) : (
          <Play className="size-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
