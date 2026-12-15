import styles from "./Select.module.css";
import type { ComponentProps } from "react";

export type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = {
  label: string;
  id: string;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  /** inline: shop-ის toolbar (label გვერდით) · field: ფორმის ველი (label ზემოთ, ჩარჩოთი) */
  variant?: "inline" | "field";
  error?: string;
} & ComponentProps<"select">;

export default function Select({
  id,
  label,
  options,
  placeholder,
  className,
  variant = "inline",
  error,
  ...props
}: SelectProps) {
  const errorId = `${id}-error`;

  return (
    <div className={variant === "field" ? styles.field : styles.sortSelect}>
      <label htmlFor={id}>{label}</label>

      <select
        className={`${className ?? ""} ${error ? styles.invalid : ""}`}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
