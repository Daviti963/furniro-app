export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
  tags: string[];
  images: string[];
  rating: number;
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type SortOption = "default" | "price-asc" | "price-desc";

export type ProductView = "grid" | "list";

export type ProductSizes = "L" | "XL" | "XS";

export type ProductColor = {
  name: string;
  hex: string;
};
