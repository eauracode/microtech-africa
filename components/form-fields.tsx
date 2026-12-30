import type { CSSProperties } from "react";

export const LABEL: CSSProperties = { display: "flex", flexDirection: "column", gap: "6px", fontWeight: 700 };

export const INPUT: CSSProperties = {
  font: "inherit",
  fontWeight: 400,
  color: "#101A4A",
  background: "#FFFFFF",
  border: "2px solid #101A4A",
  borderRadius: 0,
  padding: "12px 14px",
  minWidth: 0,
};

/** Inline error under a field, linked to it with aria-describedby. */
export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <span id={id} className="field-error">
      {error}
    </span>
  );
}

/** Props that tie an input to its error message. */
export function errorProps(id: string, error?: string) {
  return error ? { "aria-invalid": true as const, "aria-describedby": id } : {};
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Company
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
