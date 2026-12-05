import type { SortOption, ProductSizes, ProductColor } from "../types/product";

export const SORT_OPTION: { value: SortOption; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export const PRODUCTS_TOTAL = 48;

export const SIZES: { id: number; value: ProductSizes }[] = [
  { id: 1, value: "L" },
  { id: 2, value: "XL" },
  { id: 3, value: "XS" },
];


export const COLORS: ProductColor[] = [
  { name: "Purple", hex: "#816DFA" },
  { name: "Black", hex: "#000" },
  { name: "Gold", hex: "#B88E2F" },
];