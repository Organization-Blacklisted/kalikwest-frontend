import { useId } from "react";

/**
 * One text input / textarea with its error message, used by every contact form.
 *
 * - `styles` is the calling form's own CSS module (each form keeps its own look).
 * - The <label> is visually hidden (Bootstrap's `visually-hidden`) so the design is
 *   unchanged, but screen readers and click-to-focus now work.
 * - When `error` is set the field is marked `aria-invalid` and linked to its message.
 */
const FormField = ({
  name,
  label,
  placeholder,
  value,
  onChange,
  error,
  styles,
  type = "text",
  as: Tag = "input",
  rows,
  maxLength,
}) => {
  const uid = useId();
  const id = `${uid}-${name}`;
  const errorId = `${id}-error`;

  return (
    <div className={styles.inputContainer}>
      <label htmlFor={id} className="visually-hidden">
        {label || placeholder}
      </label>
      <Tag
        id={id}
        name={name}
        {...(Tag === "input" ? { type } : { rows })}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} role="alert" className={`${styles.errorText} primary-description mt-2`}>
          {error}
        </p>
      )}
    </div>
  );
};

/**
 * Spam trap: real visitors never see or fill this field; simple bots usually do.
 * Keep it OUTSIDE the form's CSS grid wrapper (it would otherwise affect `:last-child`).
 * This only stops basic bots on the client; the server should still rate-limit / verify.
 */
export const HoneypotField = ({ value, onChange }) => (
  <div
    aria-hidden="true"
    style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}
  >
    <label>
      Leave this field empty
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
    </label>
  </div>
);

export default FormField;
