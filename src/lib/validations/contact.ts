import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(160, "Email must be 160 characters or fewer.")
    .pipe(z.email("Please enter a valid email address.")),
  subject: z
    .string()
    .trim()
    .max(120, "Subject must be 120 characters or fewer.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),
});

export const contactPayloadSchema = contactFormSchema.extend({
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(200).optional().default(""),
  // Client timestamp (ms) used as a simple "filled too fast" bot signal.
  startedAt: z.number().int().nonnegative().optional(),
});

export type ContactFormValues = z.input<typeof contactFormSchema>;
export type ContactPayload = z.infer<typeof contactPayloadSchema>;
