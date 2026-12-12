import type { CartItem } from "../types/cart";

export function getSubtotal(items: CartItem[]) {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return subtotal;
}
