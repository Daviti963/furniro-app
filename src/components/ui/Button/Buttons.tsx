import styles from "./Button.module.css";

type ButtonProps = {
  value: string;
  className: string;
  onHandleCart: () => void;
};

export default function Button({
  value,
  className,
  onHandleCart,
}: ButtonProps) {
  return (
    <button className={`${styles.button} ${className}`} onClick={onHandleCart}>
      {value}
    </button>
  );
}
