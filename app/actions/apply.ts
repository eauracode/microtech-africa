"use server";

import { redirect } from "next/navigation";
import { isRef, newRef, startCheckout } from "@/lib/applications";
import { bachsConfigured } from "@/lib/bachs";
import { clean, cleanMultiline, isEmail, sendEmail } from "@/lib/email";
import { appendApplication, getApplication, sheetConfigured } from "@/lib/sheets";
import { AGE_BANDS, APPLICATION_FEE_LABEL, CONTACT, LAPTOP_OPTIONS, trackBySlug } from "@/lib/site-data";

type Field = "fullName" | "email" | "phone" | "state" | "country" | "age" | "track" | "laptop" | "experience" | "terms";

export type ApplyState = {
  status: "idle" | "error";
  message?: string;
  errors?: Partial<Record<Field, string>>;
  values?: Partial<Record<Field, string>>;
};

const NOT_OPEN = `Online applications aren't switched on yet. Please email ${CONTACT.email} or call ${CONTACT.phones[0]} to apply.`;

export async function submitApplication(_prev: ApplyState, formData: FormData): Promise<ApplyState> {
  if (clean(formData.get("company"), 100)) return { status: "idle" }; // honeypot

  const values = {
    fullName: clean(formData.get("fullName"), 100),
    email: clean(formData.get("email"), 254).toLowerCase(),
    phone: clean(formData.get("phone"), 30),
    state: clean(formData.get("state"), 60),
    country: clean(formData.get("country"), 60),
    age: clean(formData.get("age"), 20),
    track: clean(formData.get("track"), 80),
    laptop: clean(formData.get("laptop"), 20),
    experience: cleanMultiline(formData.get("experience"), 1000),
    terms: formData.get("terms") === "on" ? "on" : "",
  };

  const errors: ApplyState["errors"] = {};
  if (values.fullName.length < 2) errors.fullName = "Enter your full name.";
  if (!values.email) errors.email = "Enter your email address.";
  else if (!isEmail(values.email)) errors.email = "Enter an email address like you@email.com.";
  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone) errors.phone = "Enter a phone or WhatsApp number.";
  else if (digits.length < 7 || digits.length > 15 || /[^\d\s+()-]/.test(values.phone)) errors.phone = "Enter a phone number like +234 801 234 5678.";
  if (!values.state) errors.state = "Enter your state.";
  if (!values.country) errors.country = "Enter your country.";
  if (!AGE_BANDS.some((a) => a.value === values.age)) errors.age = "Choose your age range.";
  const track = trackBySlug(values.track);
  if (!track) errors.track = "Choose a track.";
  if (!LAPTOP_OPTIONS.some((o) => o.value === values.laptop)) errors.laptop = "Tell us whether you have a computer.";
  if (!values.terms) errors.terms = "Tick the box to agree to the programme terms.";
  if (Object.keys(errors).length) return { status: "error", message: "Please fix the highlighted fields.", errors, values };

  if (!sheetConfigured() || !bachsConfigured()) return { status: "error", message: NOT_OPEN, values };

  const ref = newRef();
  const ageLabel = AGE_BANDS.find((a) => a.value === values.age)!.label;
  const laptopLabel = LAPTOP_OPTIONS.find((o) => o.value === values.laptop)!.label;
  try {
    await appendApplication({
      "Submitted at": new Date().toISOString(),
      Ref: ref,
      "Full name": values.fullName,
      Email: values.email,
      Phone: values.phone,
      Location: `${values.state}, ${values.country}`,
      Age: ageLabel,
      Track: track!.name,
      Laptop: laptopLabel,
      Experience: values.experience,
      "Terms agreed": "Yes",
      "Payment status": "Pending payment",
    });
  } catch (err) {
    console.error("[apply] could not save application:", err);
    return { status: "error", message: `We couldn't save your application just now. Please try again in a minute, or email ${CONTACT.email}.`, values };
  }

  let checkoutUrl: string;
  try {
    const checkout = await startCheckout({ ref, email: values.email, name: values.fullName, phone: values.phone, track: track!.name });
    checkoutUrl = checkout.checkout_url;
  } catch (err) {
    console.error("[apply] could not start checkout for", ref, err);
    return {
      status: "error",
      message: `Your application is saved (reference ${ref}), but the payment page couldn't open. Please press the button again, or email ${CONTACT.email} with your reference.`,
      values,
    };
  }

  await sendEmail({
    to: CONTACT.email,
    replyTo: values.email,
    subject: `New application (awaiting payment): ${ref} ${values.fullName}`,
    text: `New ${track!.name} application, waiting for the ${APPLICATION_FEE_LABEL} payment.

Ref: ${ref}
Name: ${values.fullName}
Email: ${values.email}
Phone: ${values.phone}
Location: ${values.state}, ${values.country}
Age: ${ageLabel}
Laptop: ${laptopLabel}
Experience: ${values.experience || "-"}`,
  });

  redirect(checkoutUrl);
}

export type RetryState = { message?: string };

/** "Try payment again" on the cancelled page: a fresh checkout for a saved application. */
export async function retryPayment(_prev: RetryState, formData: FormData): Promise<RetryState> {
  const ref = String(formData.get("ref") ?? "");
  if (!isRef(ref)) return { message: "We couldn't find that application. Please apply again." };
  if (!sheetConfigured() || !bachsConfigured()) return { message: NOT_OPEN };

  let url: string;
  try {
    const row = await getApplication(ref);
    if (!row || !row.Email) return { message: "We couldn't find that application. Please apply again." };
    if (row["Payment status"] === "Paid") return { message: `Good news: the payment for ${ref} has already gone through. Check your email for the receipt.` };
    const checkout = await startCheckout({ ref, email: row.Email, name: row["Full name"] || "", phone: row.Phone, track: row.Track || "" }, true);
    url = checkout.checkout_url;
  } catch (err) {
    console.error("[apply] retry failed for", ref, err);
    return { message: `The payment page couldn't open just now. Please try again, or email ${CONTACT.email} with your reference.` };
  }
  redirect(url);
}
