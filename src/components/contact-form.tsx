import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_EMAIL,
  CONTACT_ENDPOINT,
  contactMailto,
  contactSchema,
  type ContactMessage,
} from "@/lib/contact";

type Field = keyof ContactMessage;
type Status = "idle" | "sending" | "sent" | "email" | "error";

const empty: ContactMessage = { name: "", email: "", clinicName: "", city: "", whatsapp: "", dailyPatients: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactMessage>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  function update(field: Field, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => {
      const { [field]: _removed, ...rest } = e;
      return rest;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field;
        next[field] ??= issue.message;
      }
      setErrors(next);
      setStatus("idle");
      return;
    }
    setErrors({});

    if (!CONTACT_ENDPOINT) {
      setStatus("email");
      window.location.href = contactMailto(parsed.data);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok) throw new Error(`Contact endpoint answered ${response.status}`);
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  const describedBy = (field: Field) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `contact-${field}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid items-start gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className="h-11 bg-background"
            maxLength={100}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            {...describedBy("name")}
          />
          {fieldError("name")}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@clinic.com"
            className="h-11 bg-background"
            maxLength={255}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            {...describedBy("email")}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className="grid items-start gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="contact-clinic">Clinic name</Label>
          <Input id="contact-clinic" name="clinicName" autoComplete="organization" placeholder="Your clinic" className="h-11 bg-background" maxLength={120} value={values.clinicName} onChange={(e) => update("clinicName", e.target.value)} {...describedBy("clinicName")} />
          {fieldError("clinicName")}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-city">City</Label>
          <Input id="contact-city" name="city" autoComplete="address-level2" placeholder="e.g. Kolkata" className="h-11 bg-background" maxLength={80} value={values.city} onChange={(e) => update("city", e.target.value)} {...describedBy("city")} />
          {fieldError("city")}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-whatsapp">WhatsApp number</Label>
          <Input id="contact-whatsapp" name="whatsapp" type="tel" autoComplete="tel" placeholder="+91 …" className="h-11 bg-background" maxLength={20} value={values.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} {...describedBy("whatsapp")} />
          {fieldError("whatsapp")}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-patients">Patients per day</Label>
          <Input id="contact-patients" name="dailyPatients" inputMode="numeric" placeholder="e.g. 40" className="h-11 bg-background" maxLength={20} value={values.dailyPatients} onChange={(e) => update("dailyPatients", e.target.value)} {...describedBy("dailyPatients")} />
          {fieldError("dailyPatients")}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell me a little about your clinic or question"
          className="resize-none bg-background"
          maxLength={2000}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          {...describedBy("message")}
        />
        {fieldError("message")}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={status === "sending"}
          className="group w-full rounded-full sm:w-auto transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0"
        >
          <Send
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {status === "sent" ? "Thanks — your message has been sent." : null}
          {status === "email"
            ? "Your email app should open with this message ready to send."
            : null}
          {status === "error" ? (
            <>
              That didn't go through. Please try again or email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-primary underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </>
          ) : null}
        </p>
      </div>
    </form>
  );
}
