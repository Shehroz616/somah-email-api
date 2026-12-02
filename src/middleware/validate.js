import { z } from 'zod';

const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1).max(120),
  company: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(254),
  message: z.string().trim().max(5000).optional().default(''),
  division: z.string().trim().max(120).optional().default(''),
  source: z.enum(['Somah Group', 'Somah Funding', 'Somah FX', 'Somah Pay']),
  customerType: z.union([z.enum(['institution', 'corporate']), z.literal('')]).optional().default(''),
});

export function validateContact(req, res, next) {
  const result = contactSubmissionSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({ error: 'Please check the enquiry details and try again.' });
  }

  req.body = result.data;
  return next();
}
