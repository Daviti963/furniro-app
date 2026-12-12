"use client";
import { useCartStore } from "../../../store/cartStore";
import CartTableRowGrid from "./CartTableRowGrid/CartTableRowGrid";

export default function CartTableRow() {
  const items = useCartStore((state) => state.items);
  const removeitem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore(state => state.updateQuantity)
  return (
    <CartTableRowGrid
      items={items}
      updateQuantity={updateQuantity as () => void}
      removeItem={(id?: string) => {
        if (id) removeitem(id);
      }}
    />
  );
}
