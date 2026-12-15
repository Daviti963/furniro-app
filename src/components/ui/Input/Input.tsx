import { ComponentProps } from "react";
import styles from "./Input.module.css";

type InputProps = {
  label: string;
  id: string;
  hideLabel?: boolean;
  className?: string;
  error?: string;
} & ComponentProps<"input">;

export default function Input({
  label,
  id,
  hideLabel = false,
  className = "",
  error,
  ...props
}: InputProps) {
  const errorId = `${id}-error`;

  return (
    <div className={`${styles.field} ${className}`}>
      <label
        htmlFor={id}
        className={hideLabel ? styles.visuallyHidden : styles.label}
      >
        {label}
      </label>
      <input
        id={id}
        className={`${styles.input} ${error ? styles.invalid : ""}`}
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
