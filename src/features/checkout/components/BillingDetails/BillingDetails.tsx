"use client";
import styles from "./BillingDetails.module.css";
import { useFormContext, useWatch } from "react-hook-form";
import Input from "@/src/components/ui/Input/Input";
import Select from "@/src/components/ui/Select/Select";
import { COUNTRY_OPTIONS, PROVINCE_OPTIONS } from "../../constants/checkout";
import type { CheckoutFormValues, CountryCode } from "../../types/checkout";

export default function BillingDetails() {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  const country = useWatch({ control, name: "country" }) as CountryCode | "";

  const provinceOptions = country ? PROVINCE_OPTIONS[country] : [];

  return (
    <section className={styles.billingDetails}>
      <h2 className={styles.title}>Billing details</h2>

      <div className={styles.fields}>
        <div className={styles.nameRow}>
          <Input
            label="First Name"
            id="firstName"
            type="text"
            autoComplete="given-name"
            error={errors.firstName?.message}
            {...register("firstName")}
          />
          <Input
            label="Last Name"
            id="lastName"
            type="text"
            autoComplete="family-name"
            error={errors.lastName?.message}
            {...register("lastName")}
          />
        </div>

        <Input
          label="Company Name (Optional)"
          id="companyName"
          type="text"
          autoComplete="organization"
          error={errors.companyName?.message}
          {...register("companyName")}
        />

        <Select
          variant="field"
          options={COUNTRY_OPTIONS}
          id="country"
          label="Country / Region"
          placeholder="Select a country"
          autoComplete="country"
          error={errors.country?.message}
          {...register("country", {
            onChange: () => setValue("province", ""),
          })}
        />

        <Input
          label="Street address"
          id="streetAddress"
          type="text"
          autoComplete="street-address"
          error={errors.streetAddress?.message}
          {...register("streetAddress")}
        />

        <Input
          label="Town / City"
          id="townCity"
          type="text"
          autoComplete="address-level2"
          error={errors.townCity?.message}
          {...register("townCity")}
        />

        <Select
          variant="field"
          options={provinceOptions}
          id="province"
          label="Province"
          placeholder={country ? "Select a province" : "Select a country first"}
          disabled={!country}
          error={errors.province?.message}
          {...register("province")}
        />

        <Input
          label="ZIP code"
          id="zipCode"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          error={errors.zipCode?.message}
          {...register("zipCode")}
        />

        <Input
          label="Phone"
          id="phone"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone", {
            // მხოლოდ ციფრები, +, ჰარი, - და ფრჩხილები; ასოები იშლება
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
              const cleaned = e.target.value.replace(/[^0-9+\s()-]/g, "");
              if (cleaned !== e.target.value) setValue("phone", cleaned);
            },
          })}
        />

        <Input
          label="Email address"
          id="email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          className={styles.additional}
          label="Additional information"
          hideLabel
          id="additionalInfo"
          type="text"
          placeholder="Additional information"
          error={errors.additionalInfo?.message}
          {...register("additionalInfo")}
        />
      </div>
    </section>
  );
}
