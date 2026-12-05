import type { Product } from "../types/product";
import { getProductsByCategory } from "./getProducts";
import { repeatProducts } from "../utils/repeatProducts";
import { PRODUCTS_TOTAL } from "../constants/constants";
export async function getProductById(id: number): Promise<Product | undefined> {
  const product = await getProductsByCategory("furniture");
  const allProducts = repeatProducts(product, PRODUCTS_TOTAL);

  return allProducts.find((product) => product.listingId === id);
}
