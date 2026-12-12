"use client";
import styles from "./CartTotals.module.css";
import Link from "next/link";
import { useCartStore } from "../../store/cartStore";
import { getSubtotal } from "../../utils/getSubtotal";
import { formatPrice } from "@/src/utils/formatPrice";

export default function CartTotals() {
  const items = useCartStore((state) => state.items);
  const subtotal = formatPrice(getSubtotal(items));
  return (
    <div className={styles.cartTotals}>
      <h3 className={styles.title}>Cart Totals</h3>

      <dl className={styles.list}>
        <div className={styles.row}>
          <dt>Subtotal</dt>
          <dd className={styles.subtotal}>{subtotal}</dd>
        </div>
        <div className={styles.row}>
          <dt>Total</dt>
          <dd className={styles.total}>{subtotal}</dd>
        </div>
      </dl>

      <Link href="/checkout" className={styles.checkout}>
        Check Out
      </Link>
    </div>
  );
}
