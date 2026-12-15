import { z } from "zod";
import { PROVINCE_OPTIONS } from "../constants/checkout";
import type { CountryCode } from "../types/checkout";

const isCountryCode = (value: string): value is CountryCode =>
  value in PROVINCE_OPTIONS;

export const checkoutSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required"),
    lastName: z.string().trim().min(1, "Last name is required"),
    companyName: z.string().trim(),
    country: z
      .string()
      .refine(isCountryCode, "Select a country"),
    streetAddress: z.string().trim().min(1, "Street address is required"),
    townCity: z.string().trim().min(1, "Town / City is required"),
    // disabled select-ის მნიშვნელობა undefined-ია, ამიტომ error აქაც გვჭირდება
    province: z.string({ error: "Select a province" }).min(1, "Select a province"),
    zipCode: z
      .string()
      .trim()
      .regex(/^[A-Za-z0-9 -]{3,10}$/, "Enter a valid ZIP code"),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s()-]{7,20}$/, "Enter a valid phone number"),
    email: z.string().trim().pipe(z.email("Enter a valid email")),
    additionalInfo: z.string().trim().max(500, "Maximum 500 characters"),
    paymentMethod: z.enum(["bank", "cash"], { error: "Select a payment method" }),
  })
  // province არჩეულ ქვეყანას უნდა ეკუთვნოდეს
  .refine(
    ({ country, province }) =>
      !isCountryCode(country) ||
      PROVINCE_OPTIONS[country].some((option) => option.value === province),
    { path: ["province"], message: "Select a province" },
  );
