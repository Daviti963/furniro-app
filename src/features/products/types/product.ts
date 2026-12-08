export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
  tags: string[];
  rating: number;
  images: string[];
  weight: number;
  dimensions: ProductDimensions;
  warrantyInformation: string;
  shippingInformation: string;
  reviews: ProductReview[];
};

export type ProductDimensions = {
  width: number;
  height: number;
  depth: number;
};

export type ProductReview = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type ProductColor = {
  name: string;
  hex: string;
};

export type SortOption = "default" | "price-asc" | "price-desc";

export type ProductView = "grid" | "list";

export type ProductSizeValue = "L" | "XL" | "XS";

export type ProductTab = "description" | "additional" | "reviews";
