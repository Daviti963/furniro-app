import type { z } from "zod";
import type { checkoutSchema } from "../schemas/checkoutSchema";

export type CountryCode = "GE" | "DE" | "IT";

export type PaymentMethod = "bank" | "cash";

/** ფორმის მნიშვნელობები (input — რასაც ფორმა ინახავს) */
export type CheckoutFormValues = z.input<typeof checkoutSchema>;

/** ვალიდაციის შემდეგ მიღებული მონაცემი */
export type CheckoutData = z.output<typeof checkoutSchema>;

export type PlacedOrder = {
  orderId: string;
  firstName: string;
  email: string;
  total: number;
};
