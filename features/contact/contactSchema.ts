import * as z from "zod/mini";

// The rules for the contact form. Spaces at the start and end are removed first,
// so a field with only spaces counts as empty.
export const contactSchema = z.object({
  name: z
    .string()
    .check(z.trim(), z.minLength(3, "Name must be at least 3 characters")),
  subject: z
    .string()
    .check(z.trim(), z.minLength(3, "Subject must be at least 3 characters")),
  email: z.string().check(z.trim(), z.email("Enter a valid email address")),
  message: z
    .string()
    .check(z.trim(), z.minLength(10, "Message must be at least 10 characters")),
  // Hidden from people, but spam bots fill it in. Netlify drops those messages.
  "bot-field": z.string(),
});

export type ContactValues = z.infer<typeof contactSchema>;
