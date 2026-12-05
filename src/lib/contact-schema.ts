import { z } from 'zod';

/**
 * Shared by the client form and the API route. Error messages are translation keys
 * under `contact.form.errors.*`, so both locales render the right text.
 */
export const projectTypes = ['web', 'erp', 'pos', 'ecommerce', 'mobile', 'automation', 'custom', 'other'] as const;
export type ProjectType = (typeof projectTypes)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'nameMin').max(100, 'nameMax'),
  email: z.string().trim().max(200, 'email').pipe(z.email('email')),
  projectType: z.enum(projectTypes, { error: 'projectType' }),
  budget: z.string().trim().max(120, 'budgetMax').optional().or(z.literal('')),
  details: z.string().trim().min(20, 'detailsMin').max(5000, 'detailsMax'),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Extra anti-spam fields sent alongside the form; validated only on the server. */
export const antiSpamSchema = z.object({
  /** Honeypot: hidden from humans, must stay empty. */
  company: z.string().max(0).optional().or(z.literal('')),
  /** Epoch ms when the form was rendered. */
  startedAt: z.number().int().positive(),
});

export const MIN_FILL_MS = 3000;
