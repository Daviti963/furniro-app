"use client";
import styles from "./OrderSummary.module.css";
import Link from "next/link";
import { useFormContext, useWatch } from "react-hook-form";
import { useCartStore } from "@/src/features/cart/store/cartStore";
import { getSubtotal } from "@/src/features/cart/utils/getSubtotal";
import { formatPrice } from "@/src/utils/formatPrice";
import { PAYMENT_METHODS } from "../../constants/checkout";
import type { CheckoutFormValues } from "../../types/checkout";

export default function OrderSummary() {
  const items = useCartStore((state) => state.items);
  const subtotal = getSubtotal(items);
  const isEmpty = items.length === 0;

  const {
    register,
    control,
    formState: { errors, isSubmitting },
  } = useFormContext<CheckoutFormValues>();

  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  return (
    <section className={styles.orderSummary} aria-label="Your order">
      <div className={styles.totals}>
        <div className={styles.row}>
          <h3 className={styles.heading}>Product</h3>
          <h3 className={styles.heading}>Subtotal</h3>
        </div>

        {isEmpty ? (
          <p className={styles.empty}>
            Your cart is empty. <Link href="/shop">Go to shop</Link>
          </p>
        ) : (
          <ul className={styles.items}>
            {items.map((item) => (
              <li key={item.id} className={styles.row}>
                <span className={styles.itemName}>
                  {item.title}
                  <span className={styles.itemQuantity}>
                    {" "}
                    x {item.quantity}
                  </span>
                </span>
                <span className={styles.value}>
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.row}>
          <span className={styles.label}>Subtotal</span>
          <span className={styles.value}>{formatPrice(subtotal)}</span>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>Total</span>
          <span className={styles.total}>{formatPrice(subtotal)}</span>
        </div>
      </div>

      <fieldset className={styles.payment}>
        <legend className={styles.visuallyHidden}>Payment method</legend>

        {PAYMENT_METHODS.map((method) => {
          const isChecked = method.value === paymentMethod;

          return (
            <div key={method.value} className={styles.method}>
              <label className={styles.radioLabel}>
                <input
                  className={styles.radio}
                  type="radio"
                  value={method.value}
                  {...register("paymentMethod")}
                />
                <span className={isChecked ? styles.checked : ""}>
                  {method.label}
                </span>
              </label>

              {isChecked && (
                <p className={styles.description}>{method.description}</p>
              )}
            </div>
          );
        })}

        {errors.paymentMethod && (
          <p className={styles.error}>{errors.paymentMethod.message}</p>
        )}
      </fieldset>

      <p className={styles.privacy}>
        Your personal data will be used to support your experience throughout
        this website, to manage access to your account, and for other purposes
        described in our <strong>privacy policy</strong>.
      </p>

      <button
        type="submit"
        className={styles.placeOrder}
        disabled={isEmpty || isSubmitting}
      >
        {isSubmitting ? "Placing order..." : "Place order"}
      </button>
    </section>
  );
}
