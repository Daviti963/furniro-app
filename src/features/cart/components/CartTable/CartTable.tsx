import styles from "./CartTable.module.css";

type CartTable = "Product" | "Price" | "Quantity" | "Subtotal";

const CART_TABLE: { id: number; label: CartTable }[] = [
  { id: 1, label: "Product" },
  { id: 2, label: "Price" },
  { id: 3, label: "Quantity" },
  { id: 4, label: "Subtotal" },
];

export default function CartTable() {
  return (
    <ul className={styles.cartTable}>
      {CART_TABLE.map((i) => (
        <li key={i.id}>
          <span>{i.label}</span>
        </li>
      ))}
    </ul>
  );
}
