import { SelectOption } from "@/src/components/ui/Select/Select";
import type { CheckoutFormValues, CountryCode, PaymentMethod } from "../types/checkout";

export const COUNTRY_CODES = ["GE", "DE", "IT"] as const satisfies readonly CountryCode[];

export const COUNTRY_OPTIONS: SelectOption[] = [
  { value: "GE", label: "Georgia" },
  { value: "DE", label: "Germany" },
  { value: "IT", label: "Italy" },
];

export const PROVINCE_OPTIONS: Record<CountryCode, SelectOption[]> = {
  GE: [
    { value: "TB", label: "Tbilisi" },
    { value: "AJ", label: "Adjara" },
    { value: "IM", label: "Imereti" },
  ],
  DE: [
    { value: "BY", label: "Bavaria" },
    { value: "BE", label: "Berlin" },
    { value: "NW", label: "North Rhine-Westphalia" },
  ],
  IT: [
    { value: "LAZ", label: "Lazio" },
    { value: "LOM", label: "Lombardy" },
    { value: "TOS", label: "Tuscany" },
  ],
};

export const PAYMENT_METHODS: {
  value: PaymentMethod;
  label: string;
  description: string;
}[] = [
  {
    value: "bank",
    label: "Direct Bank Transfer",
    description:
      "Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.",
  },
  {
    value: "cash",
    label: "Cash On Delivery",
    description: "Pay with cash when your order is delivered to your door.",
  },
];

export const CHECKOUT_DEFAULT_VALUES: CheckoutFormValues = {
  firstName: "",
  lastName: "",
  companyName: "",
  country: "",
  streetAddress: "",
  townCity: "",
  province: "",
  zipCode: "",
  phone: "",
  email: "",
  additionalInfo: "",
  paymentMethod: "bank",
};
