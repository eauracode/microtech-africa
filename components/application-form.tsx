"use client";

import { useActionState } from "react";
import { submitApplication, type ApplyState } from "@/app/actions/apply";
import { errorProps, FieldError, Honeypot, INPUT, LABEL } from "@/components/form-fields";
import { AGE_BANDS, APPLICATION_FEE_LABEL, LAPTOP_OPTIONS, TRACKS } from "@/lib/site-data";

const initial: ApplyState = { status: "idle" };
const PILL = { position: "relative", border: "2px solid #101A4A", padding: "11px 18px", fontWeight: 500 } as const;
const GROUP = { margin: 0, padding: 0, border: 0, minWidth: 0 } as const;

function Pills({ name, options, checked, error }: { name: string; options: readonly { value: string; label: string }[]; checked?: string; error?: string }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      {options.map((o) => (
        <label key={o.value} className="pill" style={PILL}>
          <input type="radio" name={name} value={o.value} required defaultChecked={checked === o.value} {...(error ? { "aria-invalid": true } : {})} />
          {o.label}
        </label>
      ))}
    </div>
  );
}

export function ApplicationForm({ initialTrack }: { initialTrack?: string }) {
  const [state, action, pending] = useActionState(submitApplication, initial);
  const e = state.errors ?? {};
  const v = state.values ?? {};

  return (
    <form
      action={action}
      noValidate
      style={{
        marginTop: "32px",
        background: "#FFFFFF",
        border: "4px solid #101A4A",
        padding: "clamp(22px, 2.6vw, 38px)",
        display: "flex",
        flexDirection: "column",
        gap: "26px",
        position: "relative",
      }}
    >
      <Honeypot />
      <div aria-live="polite" style={{ display: state.message ? "block" : "none" }}>
        {state.message ? (
          <p className="form-alert" role="alert">
            {state.message}
          </p>
        ) : null}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "22px 24px" }}>
        <label style={LABEL}>
          Full name
          <input type="text" name="fullName" autoComplete="name" placeholder="Adaeze Okonkwo" required maxLength={100} defaultValue={v.fullName} style={INPUT} {...errorProps("a-name-err", e.fullName)} />
          <FieldError id="a-name-err" error={e.fullName} />
        </label>
        <label style={LABEL}>
          Email
          <input type="email" name="email" autoComplete="email" placeholder="you@email.com" required maxLength={254} defaultValue={v.email} style={INPUT} {...errorProps("a-email-err", e.email)} />
          <FieldError id="a-email-err" error={e.email} />
        </label>
        <label style={LABEL}>
          Phone or WhatsApp
          <input type="tel" name="phone" autoComplete="tel" placeholder="+234 801 234 5678" required maxLength={30} defaultValue={v.phone} style={INPUT} {...errorProps("a-phone-err", e.phone)} />
          <FieldError id="a-phone-err" error={e.phone} />
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
          <label style={LABEL}>
            State
            <input type="text" name="state" autoComplete="address-level1" placeholder="Lagos" required maxLength={60} defaultValue={v.state} style={INPUT} {...errorProps("a-state-err", e.state)} />
            <FieldError id="a-state-err" error={e.state} />
          </label>
          <label style={LABEL}>
            Country
            <input type="text" name="country" autoComplete="country-name" required maxLength={60} defaultValue={v.country ?? "Nigeria"} style={INPUT} {...errorProps("a-country-err", e.country)} />
            <FieldError id="a-country-err" error={e.country} />
          </label>
        </div>
      </div>

      <fieldset style={GROUP} {...(e.age ? { "aria-describedby": "a-age-err" } : {})}>
        <legend style={{ padding: 0, fontWeight: 700, marginBottom: "10px" }}>Age</legend>
        <Pills name="age" options={AGE_BANDS} checked={v.age} error={e.age} />
        <FieldError id="a-age-err" error={e.age} />
      </fieldset>

      <label style={LABEL}>
        Which track do you want?
        <select
          name="track"
          required
          defaultValue={v.track ?? initialTrack ?? ""}
          style={{ ...INPUT, fontWeight: 500, width: "100%", maxWidth: "100%", boxSizing: "border-box" }}
          {...errorProps("a-track-err", e.track)}
          aria-describedby={e.track ? "a-track-err a-track-help" : "a-track-help"}
        >
          <option value="" disabled>
            Choose a track
          </option>
          {TRACKS.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.name}
            </option>
          ))}
        </select>
        <FieldError id="a-track-err" error={e.track} />
        <span id="a-track-help" style={{ fontWeight: 400, fontSize: "16px" }}>
          Not sure? Pick the closest one. Our team can help you switch before classes start.
        </span>
      </label>

      <fieldset style={GROUP} aria-describedby={e.laptop ? "a-laptop-help a-laptop-err" : "a-laptop-help"}>
        <legend style={{ padding: 0, fontWeight: 700, marginBottom: "4px" }}>Do you have a laptop or desktop computer?</legend>
        <p id="a-laptop-help" style={{ margin: "0 0 10px", fontSize: "16px" }}>
          You&apos;ll need one for projects. A phone works for following live classes.
        </p>
        <Pills name="laptop" options={LAPTOP_OPTIONS} checked={v.laptop} error={e.laptop} />
        <FieldError id="a-laptop-err" error={e.laptop} />
      </fieldset>

      <label style={LABEL}>
        <span>
          Any experience in this track? <span style={{ fontWeight: 400 }}>(optional)</span>
        </span>
        <textarea
          name="experience"
          rows={3}
          maxLength={1000}
          placeholder="For example: I've used Excel at work, or I'm starting from zero."
          defaultValue={v.experience}
          style={INPUT}
        />
      </label>

      <details className="terms" style={{ borderTop: "4px solid #101A4A", borderBottom: "4px solid #101A4A" }}>
        <summary style={{ padding: "16px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", fontWeight: 700, fontSize: "20px" }}>
          <span>Read the programme terms</span>
          <svg className="plus" aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "0 0 22px" }}>
            <path d="M11 1v20M1 11h20" stroke="#101A4A" strokeWidth="4" />
          </svg>
        </summary>
        <div style={{ padding: "0 0 20px", display: "flex", flexDirection: "column", gap: "14px", fontSize: "17px" }}>
          <p style={{ margin: 0 }}>
            <strong style={{ display: "block" }}>Commitment</strong>
            This is a virtual, foundational programme endorsed by the Lagos State Ministry of Science and Technology. You agree to attend sessions, take tests, meet
            deadlines and work with your group. Repeated absence or missed requirements can lead to withdrawal.
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ display: "block" }}>Code of conduct</strong>
            Harassment, plagiarism, disruption or misuse of course material can lead to suspension or removal, without a refund of fees paid.
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ display: "block" }}>Your data</strong>
            We store your details securely and use them only to run the programme. We&apos;ll add you to cohort channels; you can opt out of non-essential
            messages at any time.
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ display: "block" }}>Certification</strong>
            Graduates receive a completion certificate endorsed by the Ministry, and join the alumni network for mentorship and job support.
          </p>
        </div>
      </details>

      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <label style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontWeight: 500 }}>
          <input className="check" type="checkbox" name="terms" required defaultChecked={v.terms === "on"} {...errorProps("a-terms-err", e.terms)} />
          I&apos;ve read the programme terms and agree to take part actively for the full six weeks.
        </label>
        <FieldError id="a-terms-err" error={e.terms} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px" }}>
        <button
          className="b pay"
          type="submit"
          disabled={pending}
          style={{ font: "inherit", display: "inline-block", background: "#0C5A06", color: "#FFFFFF", fontWeight: 700, fontSize: "20px", border: 0, cursor: "pointer", padding: "17px 30px" }}
        >
          {pending ? "Opening secure checkout…" : `Continue to payment (${APPLICATION_FEE_LABEL})`}
        </button>
        <p style={{ margin: 0, fontSize: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
          <svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18" style={{ flex: "0 0 16px" }}>
            <rect x="1.5" y="8" width="13" height="9" fill="none" stroke="#101A4A" strokeWidth="2" />
            <path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="#101A4A" strokeWidth="2" />
          </svg>
          Payments secured by Bachs. You&apos;ll return here when you&apos;re done.
        </p>
      </div>
    </form>
  );
}
