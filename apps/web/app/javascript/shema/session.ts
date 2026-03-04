import { emailSchema, passwordSchema } from '@/shema/accounts';
import { z } from 'zod';

export const sessionSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
