"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { errorProps, FieldError, Honeypot, INPUT, LABEL } from "@/components/form-fields";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const e = state.errors ?? {};
  const v = state.status === "error" ? state.values : undefined;

  return (
    <form
      action={action}
      noValidate
      style={{
        background: "#FFFFFF",
        border: "4px solid #101A4A",
        margin: "clamp(24px, 4vw, 56px) clamp(20px, 3vw, 44px)",
        padding: "clamp(22px, 2.6vw, 38px)",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        position: "relative",
      }}
    >
      <Honeypot />
      <label style={LABEL}>
        Name
        <input type="text" name="name" autoComplete="name" placeholder="Ada" required maxLength={100} defaultValue={v?.name} style={INPUT} {...errorProps("c-name-err", e.name)} />
        <FieldError id="c-name-err" error={e.name} />
      </label>
      <label style={LABEL}>
        Email
        <input type="email" name="email" autoComplete="email" placeholder="you@email.com" required maxLength={254} defaultValue={v?.email} style={INPUT} {...errorProps("c-email-err", e.email)} />
        <FieldError id="c-email-err" error={e.email} />
      </label>
      <label style={LABEL}>
        Message
        <textarea name="message" rows={3} placeholder="Tell us what you'd like to know" required maxLength={5000} defaultValue={v?.message} style={INPUT} {...errorProps("c-msg-err", e.message)} />
        <FieldError id="c-msg-err" error={e.message} />
      </label>
      <div aria-live="polite">
        {state.status !== "idle" && state.message ? <p className={state.status === "ok" ? "form-ok" : "form-alert"}>{state.message}</p> : null}
      </div>
      <button
        className="b"
        type="submit"
        disabled={pending}
        style={{ font: "inherit", fontWeight: 700, alignSelf: "flex-start", background: "#0C5A06", color: "#FFFFFF", border: 0, padding: "15px 28px", cursor: "pointer" }}
      >
        {pending ? "Sending…" : "Contact Us"}
      </button>
    </form>
  );
}
