"use client";
import styles from "./ProductOptions.module.css";
import type { ProductSizes } from "../../../types/product";
import { SIZES, COLORS } from "../../../constants/constants";
import { useState } from "react";
const MIN_QUANTITY = 1;

export default function ProductOptions() {
  const [productSize, setProductSize] = useState<ProductSizes>(SIZES[0].value);
  const [productColor, setProductColor] = useState(COLORS[0].name);
  const [quantity, setQuantity] = useState<number>(MIN_QUANTITY);
  return (
    <div className={styles.productOptions}>
      <div className={styles.sizeButtons}>
        <span className={styles.title}>Size</span>
        <div className={styles.div}>
          {SIZES.map((size) => {
            const isActive = size.value === productSize;
            return (
              <button
                className={`${styles.button} ${styles.sizeButton} ${isActive ? styles.active : ""}`}
                key={size.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setProductSize(size.value)}
              >
                {size.value}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.colorButtons}>
        <span className={styles.title}>Color</span>

        <div className={styles.div}>
          {COLORS.map((color) => {
            const isActive = color.name === productColor;
            return (
              <button
                style={{ backgroundColor: color.hex }}
                className={`${styles.button}  ${styles.colorButton} ${isActive ? styles.active : ""}`}
                key={color.name}
                aria-label={color.name}
                aria-pressed={isActive}
                type="button"
                onClick={() => setProductColor(color.name)}
              ></button>
            );
          })}
        </div>
      </div>

      <div className={styles.quantityButtons}>
        <button
          onClick={() =>
            setQuantity((prev) => Math.max(prev - 1, MIN_QUANTITY))
          }
          disabled={quantity <= MIN_QUANTITY}
          aria-label="Decrease quantity"
          type="button"
        >
          -
        </button>
        <span>{quantity}</span>
        <button
          onClick={() => setQuantity((prev) => prev + 1)}
          aria-label="Increase quantity"
          type="button"
        >
          +
        </button>
      </div>
    </div>
  );
}
