import { ComponentProps } from "react";
import styles from "./Textarea.module.css";

type TextareaProps = {
  label: string;
  id: string;
  className?: string;
  error?: string;
} & ComponentProps<"textarea">;

export default function Textarea({
  label,
  id,
  className = "",
  error,
  ...props
}: TextareaProps) {
  const errorId = `${id}-error`;

  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <textarea
        id={id}
        className={`${styles.textarea} ${error ? styles.invalid : ""}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
