"use client";
import styles from "./CheckoutForm.module.css";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BillingDetails from "../BillingDetails/BillingDetails";
import OrderSummary from "../OrderSummary/OrderSummary";
import OrderSuccess from "../OrderSuccess/OrderSuccess";
import { checkoutSchema } from "../../schemas/checkoutSchema";
import { CHECKOUT_DEFAULT_VALUES } from "../../constants/checkout";
import type {
  CheckoutData,
  CheckoutFormValues,
  PlacedOrder,
} from "../../types/checkout";
import { useCartStore } from "@/src/features/cart/store/cartStore";
import { getSubtotal } from "@/src/features/cart/utils/getSubtotal";

const SUBMIT_DELAY = 800;

export default function CheckoutForm() {
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const methods = useForm<CheckoutFormValues, unknown, CheckoutData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: CHECKOUT_DEFAULT_VALUES,
    mode: "onTouched",
  });

  const onSubmit = async (data: CheckoutData): Promise<void> => {
    // ყოველთვის უახლესი კალათა, render-ის დროინდელი კი არა
    const { items, clearCart } = useCartStore.getState();
    if (items.length === 0) return;

    await new Promise((resolve) => setTimeout(resolve, SUBMIT_DELAY));

    setPlacedOrder({
      orderId: crypto.randomUUID().slice(0, 8).toUpperCase(),
      firstName: data.firstName,
      email: data.email,
      total: getSubtotal(items),
    });

    clearCart();
    methods.reset();
  };

  if (placedOrder) {
    return (
      <div className={styles.checkoutForm}>
        <OrderSuccess order={placedOrder} />
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form
        className={`${styles.checkoutForm} ${styles.layout}`}
        onSubmit={methods.handleSubmit(onSubmit)}
        noValidate
      >
        <BillingDetails />
        <OrderSummary />
      </form>
    </FormProvider>
  );
}
