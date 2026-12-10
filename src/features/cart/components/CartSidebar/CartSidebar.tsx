"use client";
import styles from "./CartSidebar.module.css";
import Link from "next/link";
import { useEffect } from "react";
import { useCartStore } from "../../store/cartStore";
import { formatPrice } from "@/src/utils/formatPrice";
import SidebarGrid from "./SidebarGrid/SidebarGrid";

type CartSidebarProps = {
  id: string;
  isOpen: boolean;
  onClose: () => void;
};

const FOOTER_LINKS = [
  { label: "Cart", href: "/cart" },
  { label: "Checkout", href: "/checkout" },
];

export default function CartSidebar({ id, isOpen, onClose }: CartSidebarProps) {
  const items = useCartStore((state) => state.items);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`${styles.overlay} ${isOpen ? styles.open : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id={id}
        className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Shopping Cart</h2>
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close cart"
            onClick={onClose}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="19"
              viewBox="0 0 17 19"
              fill="none"
            >
              <path
                d="M5.5 5V3.5a3 3 0 0 1 6 0V5M1 5h15v12.5a.5.5 0 0 1-.5.5h-14a.5.5 0 0 1-.5-.5V5Z"
                stroke="currentColor"
              />
              <path d="m6.5 10 4 4m0-4-4 4" stroke="currentColor" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <p className={styles.empty}>Your cart is empty.</p>
        ) : (
          <SidebarGrid />
        )}

        <div className={styles.subtotal}>
          <span>Subtotal</span>
          <span className={styles.subtotalPrice}>{formatPrice(subtotal)}</span>
        </div>

        <div className={styles.footer}>
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.footerLink}
              onClick={onClose}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
}
