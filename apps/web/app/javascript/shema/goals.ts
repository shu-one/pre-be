import z from 'zod';

export const titleSchema = z
  .string()
  .min(1, '1文字以上を入力してください')
  .max(128, '128文字以下を入力してください');
export const descriptionSchema = z
  .string()
  .min(0, '0文字以上を入力してください')
  .max(1024, '1024文字以下を入力してください');

export const goalNewSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
});

export const statusSchema = z.string().min(1, 'ステータスを選択してください');

export const goalEditSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
  status: statusSchema,
});
