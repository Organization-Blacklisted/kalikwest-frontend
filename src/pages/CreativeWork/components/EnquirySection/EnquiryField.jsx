import { useId } from "react";
import styles from "./EnquirySection.module.scss";

/**
 * One enquiry control. As in the design, the label sits INSIDE the bordered box, above the value.
 * `as` is "input" (default) or "textarea".
 */
const EnquiryField = ({
  name,
  label,
  as = "input",
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  maxLength,
  rows,
  required = false,
}) => {
  const uid = useId();
  const id = `${uid}-${name}`;
  const errorId = `${id}-error`;

  const shared = {
    id,
    name,
    value,
    onChange,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    "aria-required": required || undefined,
    className: styles.control,
  };

  return (
    <div className={styles.fieldWrap}>
      <div className={`${styles.field} ${as === "textarea" ? styles.tall : ""} ${error ? styles.invalid : ""}`}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>

        {as === "textarea" ? (
          <textarea {...shared} rows={rows} placeholder={placeholder} maxLength={maxLength} />
        ) : (
          <input {...shared} type={type} placeholder={placeholder} maxLength={maxLength} />
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};

export default EnquiryField;
