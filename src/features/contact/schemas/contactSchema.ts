import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Your name is required"),
  email: z.string().trim().pipe(z.email("Enter a valid email")),
  subject: z.string().trim().max(100, "Maximum 100 characters"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Maximum 1000 characters"),
});
