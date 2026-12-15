import styles from "./OrderSuccess.module.css";
import Link from "next/link";
import { formatPrice } from "@/src/utils/formatPrice";
import type { PlacedOrder } from "../../types/checkout";

type OrderSuccessProps = {
  order: PlacedOrder;
};

export default function OrderSuccess({ order }: OrderSuccessProps) {
  return (
    <section className={styles.orderSuccess} role="status">
      <h2 className={styles.title}>Thank you, {order.firstName}!</h2>
      <p className={styles.text}>
        Your order <strong>#{order.orderId}</strong> has been placed. A
        confirmation will be sent to <strong>{order.email}</strong>.
      </p>
      <p className={styles.total}>
        Total: <span>{formatPrice(order.total)}</span>
      </p>
      <Link href="/shop" className={styles.link}>
        Continue Shopping
      </Link>
    </section>
  );
}
