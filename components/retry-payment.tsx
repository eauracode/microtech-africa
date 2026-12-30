"use client";

import { useActionState } from "react";
import { retryPayment, type RetryState } from "@/app/actions/apply";

export function RetryPayment({ appRef }: { appRef: string }) {
  const [state, action, pending] = useActionState(retryPayment, {} as RetryState);
  return (
    <form action={action} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}>
      <input type="hidden" name="ref" value={appRef} />
      <button
        className="b"
        type="submit"
        disabled={pending}
        style={{ font: "inherit", display: "inline-block", background: "#101A4A", color: "#FFFFFF", fontWeight: 700, fontSize: "20px", border: 0, cursor: "pointer", padding: "17px 30px" }}
      >
        {pending ? "Opening secure checkout…" : "Try payment again"}
      </button>
      <div aria-live="polite">{state.message ? <p className="form-alert" style={{ background: "#FFFFFF" }}>{state.message}</p> : null}</div>
      <p style={{ margin: 0, fontSize: "17px" }}>
        Application reference <strong style={{ fontWeight: 800 }}>{appRef}</strong>
      </p>
    </form>
  );
}
