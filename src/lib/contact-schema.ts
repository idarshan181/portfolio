import * as z from 'zod';

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long').regex(/^[^\x00-\x1F\x7F]+$/, 'Name has invalid characters'),
  email: z.email('Please enter a valid email address'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(5000, 'Message is too long'),
  reason: z.string().max(50).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
