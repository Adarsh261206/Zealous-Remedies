import { z } from 'zod'

export const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name too long'),

  companyName: z
    .string()
    .min(2, 'Company name required')
    .max(200, 'Company name too long'),

  email: z.string().email('Please enter a valid email address'),

  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number')
    .or(
      z
        .string()
        .regex(/^\+[1-9]\d{6,14}$/, 'Please enter a valid international number')
    ),

  productInterest: z
    .enum([
      'tablets-capsules',
      'sachets-powders',
      'effervescents',
      'multiple',
      'not-sure',
    ])
    .refine((val) => val !== undefined, {
      message: 'Please select a product',
    }),

  therapeuticSegment: z
    .enum(['ortho', 'gynec', 'derma', 'beautician', 'multiple', 'other'])
    .refine((val) => val !== undefined, {
      message: 'Please select a segment',
    }),

  message: z
    .string()
    .min(20, 'Please provide at least 20 characters of detail')
    .max(2000, 'Message too long'),
})

export type ContactFormData = z.infer<typeof contactSchema>
