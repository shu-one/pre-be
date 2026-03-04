import { z } from 'zod';

export const emailSchema = z.email('正しいメールアドレスを入力してください');
export const passwordSchema = z
  .string()
  .min(8, '8文字以上を入力してください')
  .max(128, '128文字以下を入力してください');
export const usernameSchema = z
  .string()
  .min(5, '5文字以上を入力してください')
  .max(128, '128文字以下を入力してください');

export const accountSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
    passwordConfirm: z.string(),
    username: usernameSchema,
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'パスワードが一致しません',
    path: ['passwordConfirm'],
  });
