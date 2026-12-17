import { Product } from "../types/product";
export function searchProducts<T extends Product>(products: T[], search: string): T[] {
  const cleanSearch = search.trim().toLowerCase();

  if (!cleanSearch) return products;

  return products.filter((product) =>
    product.title.toLowerCase().includes(cleanSearch),
  );
}
