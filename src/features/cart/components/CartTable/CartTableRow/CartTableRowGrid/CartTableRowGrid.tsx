import styles from "./CartTableRowGrid.module.css";
import CartTableRowList from "../CartTableRowList/CartTableRowList";
import type { CartItem } from "@/src/features/cart/types/cart";

type CartTableRowListProps = {
  items: CartItem[];
  removeItem: () => void;
  updateQuantity: () => void;
};

export default function CartTableRowGrid({
  items,
  removeItem,
  updateQuantity
}: CartTableRowListProps) {
  return (
    <ul className={styles.cartTableRow}>
      {items.map((item) => (
        <CartTableRowList
          key={item.id}
          item={item}
          removeItem={removeItem}
          updateQuantity={updateQuantity}
        />
      ))}
    </ul>
  );
}
