"use client";
import styles from "./CartMenu.module.css";
import CartIcon from "@/src/components/ui/Icons/CartIcon";
import { useState } from "react";
import { useCartStore } from "../../store/cartStore";
import CartSidebar from "../CartSidebar/CartSidebar";
import { useEffect } from "react";
const PANEL_ID = "cart-sidebar";

export default function CartMenu() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const items = useCartStore((state) => state.items);

  const count = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  return (
    <div className={styles.cartMenu}>
      <button
        type="button"
        className={styles.cartButton}
        aria-label={`Cart, ${count} items`}
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <CartIcon />
        {count >= 1 && (
          <span className={styles.badge}>{count > 99 ? "99+" : count}</span>
        )}
      </button>

      <CartSidebar
        id={PANEL_ID}
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
      />
    </div>
  );
}
