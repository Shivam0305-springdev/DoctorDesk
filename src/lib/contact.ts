import { z } from "zod";

// Address the contact form POSTs to as JSON: { name, email, message }.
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
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .max(2000, "Message must be under 2000 characters."),
});

export type ContactMessage = z.infer<typeof contactSchema>;

export function contactMailto({ name, email, message }: ContactMessage): string {
  const subject = encodeURIComponent(`Doctor Desk enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}
