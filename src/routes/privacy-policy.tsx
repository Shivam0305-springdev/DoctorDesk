import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

const title = "Privacy Policy — Doctor Desk";
const description =
  "How the Doctor Desk showcase site and WhatsApp booking assistant handle information.";

const contactEmail = "m.shivamrao@gmail.com";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicy,
});

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="border-t border-border py-9">
      <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h3]:pt-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-12 sm:px-8 md:py-16">
      <Link
        to="/"
        className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft
          className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
          aria-hidden="true"
        />
        Back to Home
      </Link>

      <h1 className="mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: December 2026</p>
      <p className="mt-6 rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
        This is a draft policy for a showcase project. It describes how this website and the Doctor
        Desk WhatsApp assistant are designed to handle information, and will be finalised before any
        clinic uses the assistant with real patients.
      </p>

      <div className="mt-10">
        <Section heading="Information We Collect">
          <h3>This showcase website</h3>
          <p>
            This website is informational. It has no accounts or sign-in. The only personal data it
            handles is what you choose to send through the contact form: your name, email address
            and message, which are used only to reply to you.
          </p>
          <p>
            The site uses Lovable's built-in visitor analytics. It uses no cookies, stores nothing
            on your device, doesn't keep IP addresses and doesn't identify visitors. It records the
            pages visited, where visitors came from, their country, browser, operating system and
            device type, how long they stay, how fast pages load, errors, and which buttons and
            links are clicked. Detailed data is kept for 90 days and daily summaries for a year.
            Lovable collects this data for us.{" "}
            <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
              Lovable's privacy policy
            </a>{" "}
            explains how it handles it.
          </p>
          <p>
            We record clicks and other actions for every visitor, unless your browser sends a Global
            Privacy Control signal. We count basic visit statistics for every visitor: pages
            visited, time on page, page speed and errors. This uses no cookies and doesn't identify
            you.
          </p>
          <p>
            Our hosting provider sets one strictly necessary cookie. It makes sure every page you
            load comes from the same version of the site. It holds no information about you and
            expires within 7 days.
          </p>

          <h3>The Doctor Desk WhatsApp assistant</h3>
          <p>When a patient messages a clinic that uses Doctor Desk, the assistant processes:</p>
          <ul>
            <li>The patient's WhatsApp phone number and profile name.</li>
            <li>The content of messages sent to the clinic's number, including button taps.</li>
            <li>Appointment window preferences, such as the chosen date and time window.</li>
          </ul>
        </Section>

        <Section heading="How Information Is Used">
          <ul>
            <li>
              <span className="text-foreground">Booking confirmation:</span> to record the chosen
              time window and confirm it to the patient.
            </li>
            <li>
              <span className="text-foreground">Inquiry handling:</span> to answer everyday
              questions about timings, fees, location and rescheduling.
            </li>
            <li>
              <span className="text-foreground">Capacity management:</span> to count expected
              patients per window and prevent overbooking.
            </li>
            <li>
              <span className="text-foreground">Human handoff:</span> to pass a conversation to the
              clinic's front desk when a window is full or a question needs a person.
            </li>
          </ul>
        </Section>

        <Section heading="Data Sharing & Third Parties">
          <p>
            Messages are sent and received through the Meta WhatsApp Cloud API, so Meta processes
            them under its own terms and privacy policy. Free-text questions may be passed to a
            language model provider to draft a reply.
          </p>
          <p>
            Booking details are shared with the clinic the patient contacted. We do not sell patient
            data, and we do not use it for advertising.
          </p>
        </Section>

        <Section heading="Data Security & Retention">
          <ul>
            <li>
              Incoming webhooks are checked with signature verification, so only genuine messages
              from WhatsApp are processed.
            </li>
            <li>
              Retention is kept minimal: booking and conversation data is held only as long as
              needed to manage appointments and resolve inquiries.
            </li>
            <li>Access to booking data is limited to the clinic and the system's operator.</li>
          </ul>
        </Section>

        <Section heading="Contact Information">
          <p>
            Questions about this policy or about Doctor Desk can be sent to Shivam Rao at{" "}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        </Section>
      </div>
    </article>
  );
}
