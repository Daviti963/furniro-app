import type { Product } from "../types/product";

export type ListedProduct = Product & { listingId: number };

export function repeatProducts(products: Product[], count: number): ListedProduct[] {
    if (products.length === 0) {
        return [];
    }

    return Array.from({ length: count }, (_, i) => ({ ...products[i % products.length], listingId: i + 1 }));
}
