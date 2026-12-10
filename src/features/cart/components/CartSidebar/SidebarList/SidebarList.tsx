import styles from "./SidebarList.module.css";
import Image from "next/image";
import type { CartItem } from "../../../types/cart";
import { useCartStore } from "../../../store/cartStore";
import { formatPrice } from "@/src/utils/formatPrice";

type SidebarListProps = {
  item: CartItem;
};

export default function SidebarList({ item }: SidebarListProps) {
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <li className={styles.item}>
      <Image
        className={styles.image}
        src={item.thumbnail}
        alt={item.title}
        width={105}
        height={105}
      />

      <div className={styles.info}>
        <h3 className={styles.itemTitle}>{item.title}</h3>
        <p className={styles.itemPrice}>
          <span>{item.quantity}</span>
          <span>x</span>
          <span className={styles.price}>{formatPrice(item.price)}</span>
        </p>
      </div>

      <button
        type="button"
        className={styles.removeButton}
        aria-label={`Remove ${item.title}`}
        onClick={() => removeItem(item.id)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
        >
          <circle cx="10" cy="10" r="10" fill="currentColor" />
          <path
            d="m7 7 6 6m0-6-6 6"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </li>
  );
}
