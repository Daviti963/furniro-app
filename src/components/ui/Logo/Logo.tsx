import Image from "next/image";
import styles from "./Logo.module.css";
import Link from "next/link";

interface LogoProp {
  className?: string;
}

export default function Logo({ className }: LogoProp) {
  return (
    <Link href="/" className={`${styles.logo} ${className}`}>
      <Image
        src="/images/main-logo.svg"
        alt="Company logo"
        width={50}
        height={32}
        priority
      />
      <h4>Furniro</h4>
    </Link>
  );
}
