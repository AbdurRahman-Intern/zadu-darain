import { z } from 'zod';

/*
 * Validation rules for the inquiry form. Error messages are translation KEYS,
 * not English text; the form passes them through t() so errors are shown in
 * the visitor's language. The same schema can validate the Laravel payload later.
 */
export const inquirySchema = z.object({
  contactName: z.string().trim().min(2, 'inquiry.errors.name').max(100, 'inquiry.errors.name'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, 'inquiry.errors.phone'),
  country: z.string().trim().min(2, 'inquiry.errors.country').max(80, 'inquiry.errors.country'),
  preferredLanguage: z.enum(['en', 'ar', 'ps', 'fa']),
  ageGroup: z.enum(['children', 'teens', 'adults'], { error: 'inquiry.errors.required' }),
  courseSlug: z.string(),
  preferredSchedule: z.enum(['morning', 'afternoon', 'evening', 'weekend', 'flexible'], { error: 'inquiry.errors.required' }),
  message: z.string().trim().max(500, 'inquiry.errors.message').optional(),
  consent: z.boolean().refine((value) => value, 'inquiry.errors.consent'),
});

export type InquiryFormValues = z.infer<typeof inquirySchema>;
