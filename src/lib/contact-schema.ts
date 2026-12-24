import * as z from 'zod';

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long').refine(s => ![...s].some(c => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127), 'Name has invalid characters'),
  email: z.email('Please enter a valid email address'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(5000, 'Message is too long'),
  reason: z.string().max(50).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
