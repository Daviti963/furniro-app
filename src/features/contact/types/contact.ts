import type { z } from "zod";
import type { contactSchema } from "../schemas/contactSchema";

export type ContactFormValues = z.input<typeof contactSchema>;

export type ContactData = z.output<typeof contactSchema>;

export type ContactInfoItem = {
  id: "address" | "phone" | "hours";
  title: string;
  lines: string[];
};
