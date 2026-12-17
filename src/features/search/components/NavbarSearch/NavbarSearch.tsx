"use client";
import styles from "./NavbarSearch.module.css";
import { useState } from "react";
import SearchIcon from "@/src/components/ui/Icons/SearchIcon";
import { ListedProduct } from "@/src/features/products/utils/repeatProducts";
import { searchProducts } from "@/src/features/products/utils/searchProducts";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/src/utils/formatPrice";

type NavbarSearchProps = {
  products: ListedProduct[];
};

export default function NavbarSearch({ products }: NavbarSearchProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const results = query.trim() ? searchProducts(products, query) : [];

  function closeSearch() {
    setIsOpen(false);
    setQuery("");
  }

  return (
    <div className={styles.navbarSearch}>
      <button
        type="button"
        className={styles.searchButton}
        aria-label="Search products"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <SearchIcon />
      </button>
      {isOpen && (
        <div className={styles.panel}>
          <input
            className={styles.input}
            type="search"
            aria-label="Search"
            placeholder="Search by name..."
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {query.trim() && results.length === 0 && (
            <p className={styles.empty}>No products found</p>
          )}

          {results.length > 0 && (
            <ul className={styles.results}>
              {results.map((product) => (
                <li key={product.listingId}>
                  <Link
                    className={styles.item}
                    onClick={closeSearch}
                    href={`/shop/${product.listingId}`}
                  >
                    <Image
                      className={styles.thumb}
                      src={product.thumbnail}
                      alt=""
                      width={56}
                      height={56}
                    />
                    <span className={styles.info}>
                      <span className={styles.title}>{product.title}</span>
                      <span className={styles.price}>
                        {formatPrice(product.price)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
