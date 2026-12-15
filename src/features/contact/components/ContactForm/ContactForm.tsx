"use client";
import styles from "./ContactForm.module.css";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/src/components/ui/Input/Input";
import Textarea from "@/src/components/ui/Textarea/Textarea";
import { contactSchema } from "../../schemas/contactSchema";
import { CONTACT_DEFAULT_VALUES } from "../../constants/contact";
import type { ContactData, ContactFormValues } from "../../types/contact";

const SUBMIT_DELAY = 800;

export default function ContactForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: CONTACT_DEFAULT_VALUES,
    mode: "onTouched",
  });

  const onSubmit = async (data: ContactData): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, SUBMIT_DELAY));

    setSentTo(data.name);
    reset();
  };

  return (
    <form
      className={styles.contactForm}
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setSentTo(null)}
      noValidate
    >
      <Input
        label="Your name"
        id="name"
        type="text"
        placeholder="Abc"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />

      <Input
        label="Email address"
        id="email"
        type="email"
        placeholder="Abc@def.com"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <Input
        label="Subject"
        id="subject"
        type="text"
        placeholder="This is an optional"
        error={errors.subject?.message}
        {...register("subject")}
      />

      <Textarea
        label="Message"
        id="message"
        placeholder="Hi! I'd like to ask about"
        rows={3}
        error={errors.message?.message}
        {...register("message")}
      />

      <button type="submit" className={styles.submit} disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Submit"}
      </button>

      <p className={styles.success} role="status">
        {sentTo &&
          `Thank you, ${sentTo}! Your message has been sent. We'll get back to you soon.`}
      </p>
    </form>
  );
}
