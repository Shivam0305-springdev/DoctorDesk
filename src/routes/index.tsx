import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarCheck,
  Check,
  Cog,
  Headset,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChatPreview } from "../components/chat-preview";
import { ContactForm } from "../components/contact-form";
import { DEMO_WHATSAPP_URL } from "../lib/contact";

const title = "Doctor Desk — WhatsApp bookings for Indian clinics";
const description =
  "A hybrid WhatsApp assistant for Indian clinics: one-tap slot booking plus LLM-powered answers to everyday patient questions.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: CalendarCheck,
    title: "Interactive Slot Booking",
    body: "Patients pick time windows (e.g., Morning 10–11 AM) in one tap — zero app downloads.",
  },
  {
    icon: Users,
    title: "Expected-Slot Capacity Guard",
    body: "Prevents overbooking with capacity limits and clean handoff to the clinic desk when windows fill up.",
  },
  {
    icon: MessageSquareText,
    title: "LLM-Powered Replies",
    body: "Answers free-text questions on timings, fees, location, and rescheduling in plain language.",
  },
  {
    icon: ShieldCheck,
    title: "Built for Reliability",
    body: "Deterministic state machine for bookings, webhook signature verification, and clear human handoff for complex cases.",
  },
];

const PHONE_TEL = "+919883146865";
// const PHONE_DISPLAY = "+91 98831 46865";

const highlights = ["No app to download", "One-tap time windows", "Human handoff built in"];

const steps = [
  {
    title: "Patient messages the clinic",
    body: "They write to the clinic's WhatsApp number, the same way they already do today.",
  },
  {
    title: "They tap a time window",
    body: "The assistant replies with tappable windows, such as Morning 10–11 AM. One tap picks one.",
  },
  {
    title: "Capacity is checked",
    body: "If the window has room, the visit is confirmed. If it is full, the chat is handed to the clinic desk.",
  },
  {
    title: "Questions get answered",
    body: "Timings, fees, location and rescheduling are answered in plain language. Anything complex goes to a person.",
  },
];

const division = [
  {
    icon: Sparkles,
    label: "Handled by AI",
    title: "Everyday questions",
    points: [
      "Understands free-text questions in the patient's own words",
      "Answers on timings, fees, location and rescheduling",
      "Replies in plain language, at any hour",
    ],
  },
  {
    icon: Cog,
    label: "Handled by fixed rules",
    title: "Bookings and capacity",
    points: [
      "A deterministic state machine runs every booking",
      "Capacity limits stop a window from being overbooked",
      "Webhook signatures are verified before a message is processed",
    ],
  },
  {
    icon: Headset,
    label: "Handed to people",
    title: "Anything complex",
    points: [
      "Full windows go to the clinic desk",
      "Complex cases get a clear human handoff",
      "Staff stay in charge of the exceptions",
    ],
  },
];

const faqs = [
  {
    q: "Do patients need to install anything?",
    a: "No. Everything happens inside WhatsApp, which patients already use. There is no separate clinic app to download.",
  },
  {
    q: "What happens when a time window is full?",
    a: "The capacity guard stops further bookings for that window and hands the conversation to the clinic desk, so nobody is double-booked.",
  },
  {
    q: "What kind of questions can it answer?",
    a: "Everyday ones: clinic timings, fees, location and rescheduling. Patients can ask in their own words rather than picking from a menu.",
  },
  {
    q: "Does the AI decide who gets an appointment?",
    a: "No. Bookings run on a deterministic state machine with fixed capacity limits. The AI only handles free-text questions.",
  },
  {
    q: "What if the assistant can't help?",
    a: "Complex cases are handed off to a person at the clinic, clearly and early, instead of the assistant guessing.",
  },
  {
    q: "Who is Doctor Desk for?",
    a: "Independent clinics in India that manage appointments over WhatsApp and phone calls and want that to be calmer and more predictable.",
  },
];

const contacts = [
  { icon: Github, label: "GitHub", href: "https://github.com/Shivam0305-springdev/" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/shivamrao-java/" },
  { icon: Mail, label: "Email", href: "mailto:m.shivamrao@gmail.com" },
];

function DemoButton() {
  return (
    <a
      href={DEMO_WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
    >
      <MessageCircle
        className="size-4 transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      />
      Try a free demo
    </a>
  );
}

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">{children}</p>;
}

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-24">
        <div>
          <div className="animate-fade-up">
            <Eyebrow>WhatsApp assistant for clinics</Eyebrow>
          </div>
          <h1
            style={{ animationDelay: "80ms" }}
            className="animate-fade-up mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl"
          >
            WhatsApp bookings for Indian clinics, without the reception chaos.
          </h1>
          <p
            style={{ animationDelay: "160ms" }}
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            A hybrid WhatsApp assistant combining one-tap interactive slot booking with LLM-powered
            responses for everyday patient questions.
          </p>
          <ul
            style={{ animationDelay: "240ms" }}
            className="animate-fade-up mt-8 flex flex-wrap gap-2"
          >
            {highlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground"
              >
                <Check className="size-3.5 text-primary" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          <div
            style={{ animationDelay: "320ms" }}
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <DemoButton />
            <p className="text-sm text-muted-foreground">Opens a chat in your WhatsApp.</p>
          </div>
        </div>
        <div style={{ animationDelay: "240ms" }} className="animate-fade-up">
          <ChatPreview />
        </div>
      </section>

      <section id="how-it-helps" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
          <Eyebrow>How It Helps</Eyebrow>
          <h2 className="reveal-on-scroll mt-4 max-w-2xl text-3xl font-semibold tracking-tight">
            Less back-and-forth for the front desk. Fewer steps for patients.
          </h2>
          <div className="reveal-on-scroll mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {features.map((f) => (
              <article
                key={f.title}
                className="group bg-card p-7 transition-colors duration-300 hover:bg-accent"
              >
                <f.icon
                  className="size-5 text-primary transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
          <Eyebrow>How It Works</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight">
            From first message to confirmed visit, inside one chat.
          </h2>
          <ol className="reveal-on-scroll mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="group border-t border-border pt-5">
                <span className="text-sm font-semibold text-primary tabular-nums transition-colors">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="why-ai" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
          <Eyebrow>Why AI</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight">
            AI for the conversation. Fixed rules for the booking.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Patients don't write in menu options. They ask things in their own words, at any hour. A
            language model is the right tool for understanding that, and the wrong tool for deciding
            who gets a slot. Doctor Desk uses each where it is strongest.
          </p>
          <div className="reveal-on-scroll mt-10 grid gap-5 md:grid-cols-3">
            {division.map((d) => (
              <article
                key={d.title}
                className="group rounded-xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110">
                  <d.icon className="size-5" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {d.label}
                </p>
                <h3 className="mt-1 text-base font-semibold">{d.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {d.points.map((p) => (
                    <li key={p} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                      <Check className="mt-1 size-3.5 text-primary" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="border-t border-border">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:py-24">
          <div>
            <Eyebrow>Why This Project</Eyebrow>
          </div>
          <div className="reveal-on-scroll space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              <span className="text-foreground">
                Independent clinics in India lose hours every day
              </span>{" "}
              juggling overflowing WhatsApp chats, repeated timing and fee questions, and missed
              calls.
            </p>
            <p>
              Most patients won't download a separate clinic app — they already live on WhatsApp.
            </p>
            <p>
              Doctor Desk exists to solve that real operational gap with simple, dependable
              automation rather than bloated clinic software.
            </p>
          </div>
        </div>
      </section>

      <section id="vision" className="relative overflow-hidden border-t border-border">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="animate-float-spin pointer-events-none absolute top-1/2 -right-16 -mt-40 size-80 fill-primary opacity-[0.06] sm:right-8"
        >
          <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" />
        </svg>
        <div className="relative mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
          <Eyebrow>Vision</Eyebrow>
          <blockquote className="reveal-on-scroll mt-6 max-w-3xl border-l-2 border-primary pl-6 text-2xl font-medium leading-snug tracking-tight text-balance sm:text-3xl">
            Make clinic scheduling effortless for patients and predictable for doctors and
            front-desk staff — starting lightweight, affordable, and reliable for independent
            clinics in India, using the app patients already trust.
          </blockquote>
          <p className="reveal-on-scroll mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Doctor Desk is my first step into this field. The bigger vision is to{" "}
            <span className="text-foreground">empower Indian healthcare IT</span>: practical,
            dependable software built around how clinics really work.
          </p>
        </div>
      </section>

      <section id="who" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
          <Eyebrow>Who I Am</Eyebrow>
          <div className="reveal-on-scroll mt-8 flex flex-col gap-6 rounded-xl border border-border bg-card p-7 transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-md sm:flex-row sm:p-9">
            <div
              aria-hidden="true"
              className="flex size-16 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-semibold text-accent-foreground"
            >
              SR
            </div>
            <div className="min-w-0">
              <h2 className="text-xl font-semibold tracking-tight">Shivam Rao</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Backend &amp; Full-Stack Engineer (Java, Spring Boot, AI Workflows)
              </p>
              <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                I'm a software engineer building practical backend and AI-powered systems. I'm
                building Doctor Desk solo with a focus on reliability, clean engineering, and
                real-world clinic workflows.
              </p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {contacts.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-sm active:translate-y-0"
                    >
                      <c.icon
                        className="size-4 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-border">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:py-24">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Common questions</h2>
          </div>
          <Accordion type="single" collapsible className="reveal-on-scroll">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="contact" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
          <div className="reveal-on-scroll relative overflow-hidden rounded-3xl bg-foreground p-6 text-background sm:p-10 md:p-12">
            <div
              aria-hidden="true"
              className="glow animate-drift pointer-events-none absolute -top-48 -left-40 size-[34rem]"
            />
            <div className="relative grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-12">
              <div className="flex flex-col">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                  Contact
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  Let's talk about your clinic.
                </h2>
                <p className="mt-4 max-w-sm leading-relaxed text-background/70">
                  Run a clinic, or curious about how Doctor Desk works? Send a note or call me
                  directly.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 md:mt-auto md:pt-10">
                  <DemoButton />
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-background/20 px-5 py-2.5 text-sm font-medium text-background transition-all duration-200 hover:-translate-y-0.5 hover:border-background/50 active:translate-y-0"
                  >
                    <Phone
                      className="size-4 transition-transform duration-200 group-hover:rotate-12"
                      aria-hidden="true"
                    />
                    Call me
                  </a>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-flex items-center rounded-full border border-background/20 px-5 py-2.5 text-sm font-medium text-background/85 transition-colors hover:border-background/50 hover:text-background"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="rounded-2xl bg-card p-6 text-card-foreground shadow-xl sm:p-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
