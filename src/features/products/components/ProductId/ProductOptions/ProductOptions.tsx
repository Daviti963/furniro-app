"use client";
import styles from "./ProductOptions.module.css";
import { SIZES, COLORS } from "../../../constants/constants";
import { useState } from "react";
import Button from "@/src/components/ui/Button/Buttons";
import type { Product } from "../../../types/product";
import { useCartStore } from "@/src/features/cart/store/cartStore";
import type { CartItem } from "@/src/features/cart/types/cart";
const MIN_QUANTITY = 1;
const CART_BUTTON_VALUE = "Add To Cart";

type ProductOptionsPros = {
  product: Product;
};

export default function ProductOptions({ product }: ProductOptionsPros) {
  const [productSize, setProductSize] = useState<
    (typeof SIZES)[number]["value"]
  >(SIZES[0].value);
  const [productColor, setProductColor] = useState(COLORS[0].name);
  const [quantity, setQuantity] = useState<number>(MIN_QUANTITY);
  const addItem = useCartStore((state) => state.addItem);

  const onHandleToCart = (): void => {
    const cartProduct: CartItem = {
      id: `${product.id}-${productSize}-${productColor}`,
      productId: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      size: productSize,
      color: productColor,
      quantity: quantity,
    };

    addItem(cartProduct);

    console.log(useCartStore.getState().items);
  };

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

      <div className={styles.buttons}>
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
        <Button
          value={CART_BUTTON_VALUE}
          className={styles.cartButton}
          onHandleCart={onHandleToCart}
        />
      </div>
    </div>
  );
}
