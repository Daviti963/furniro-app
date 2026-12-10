import type { ProductSizeValue } from "../../products/types/product";
export type CartItem = {
  id: string;
  productId: number;
  title: string;
  price: number;
  thumbnail: string;
  size: ProductSizeValue;
  color: string;
  quantity: number;
};
