import styles from "./SidebarGrid.module.css";
import { useCartStore } from "../../../store/cartStore";
import SidebarList from "../SidebarList/SidebarList";

export default function SidebarGrid() {
  const items = useCartStore((state) => state.items);

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <SidebarList key={item.id} item={item} />
      ))}
    </ul>
  );
}
