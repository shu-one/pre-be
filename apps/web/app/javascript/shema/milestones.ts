import z from 'zod';

export const titleSchema = z
  .string()
  .min(1, '1文字以上を入力してください')
  .max(255, '255文字以下を入力してください');

export const descriptionSchema = z
  .string()
  .min(1, '1文字以上を入力してください')
  .max(8192, '8192文字以下を入力してください');

export const statusSchema = z.string().min(1, 'ステータスを選択してください');

export const milestoneNewSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
});

export const milestoneEditSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
  status: statusSchema,
});
