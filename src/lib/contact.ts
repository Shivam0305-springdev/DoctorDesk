import { z } from "zod";

// Address the contact form POSTs to as JSON (clinic lead fields included).
// While this is empty, the form opens the visitor's email app with the message filled in.
export const CONTACT_ENDPOINT = "";

// WhatsApp number the "Try a free demo" buttons open a chat with (digits only, country code first).
export const DEMO_WHATSAPP_NUMBER = "919883146865";
export const DEMO_WHATSAPP_URL = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi! I'd like to try the Doctor Desk demo.",
)}`;

export const CONTACT_EMAIL = "m.shivamrao@gmail.com";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Email must be under 255 characters.")
    .email("Please enter a valid email address."),
  clinicName: z.string().trim().max(120, "Clinic name must be under 120 characters.").optional().default(""),
  city: z.string().trim().max(80, "City must be under 80 characters.").optional().default(""),
  whatsapp: z
    .string()
    .trim()
    .max(20, "WhatsApp number looks too long.")
    .regex(/^[+0-9 ()-]*$/, "Please enter a valid WhatsApp number.")
    .optional()
    .default(""),
  dailyPatients: z.string().trim().max(20).optional().default(""),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .max(2000, "Message must be under 2000 characters."),
});

export type ContactMessage = z.infer<typeof contactSchema>;

export function contactMailto(m: ContactMessage): string {
  const subject = encodeURIComponent(`Doctor Desk enquiry from ${m.clinicName || m.name}`);
  const lines = [m.message, "", `Name: ${m.name}`, `Email: ${m.email}`];
  if (m.clinicName) lines.push(`Clinic: ${m.clinicName}`);
  if (m.city) lines.push(`City: ${m.city}`);
  if (m.whatsapp) lines.push(`WhatsApp: ${m.whatsapp}`);
  if (m.dailyPatients) lines.push(`Patients/day: ${m.dailyPatients}`);
  const body = encodeURIComponent(lines.join("\n"));
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}
