"use server";

import { clean, cleanMultiline, isEmail, sendEmail } from "@/lib/email";
import { CONTACT } from "@/lib/site-data";

export type ContactState = {
  status: "idle" | "ok" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; message: string };
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Bots fill the hidden "company" field; people never see it. Pretend it worked.
  if (clean(formData.get("company"), 100)) return { status: "ok", message: "Thanks, your message is on its way." };

  const values = {
    name: clean(formData.get("name"), 100),
    email: clean(formData.get("email"), 254),
    message: cleanMultiline(formData.get("message"), 5000),
  };
  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!values.email) errors.email = "Enter your email address.";
  else if (!isEmail(values.email)) errors.email = "Enter an email address like you@email.com.";
  if (!values.message) errors.message = "Write a short message.";
  if (Object.keys(errors).length) return { status: "error", message: "Please fix the highlighted fields.", errors, values };

  const sent = await sendEmail({
    to: CONTACT.email,
    replyTo: values.email,
    subject: `Website message from ${values.name}`,
    text: `${values.message}\n\n---\nFrom: ${values.name} <${values.email}>\nSent from the contact form on the MicroTech Africa website.`,
  });

  if (!sent.ok) {
    return {
      status: "error",
      message: `Sorry, we couldn't send your message just now. Please email us directly at ${CONTACT.email}.`,
      values,
    };
  }
  return { status: "ok", message: "Thanks, your message is on its way. We reply within 48 hours." };
}
