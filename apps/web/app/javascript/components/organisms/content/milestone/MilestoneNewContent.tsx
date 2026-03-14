import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { milestoneNewSchema } from '@/shema/milestones';
import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import { toast } from 'sonner';
import { z } from 'zod';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/atoms/field';
import { Input } from '@/components/atoms/input';
import { Button } from '@/components/atoms/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@/components/atoms/input-group';
import { useNavigate, useParams } from 'react-router-dom';
import { PATH } from '@/routes/paths';

export const MilestoneNewContent = () => {
  const navigate = useNavigate();
  const { goalId } = useParams<{ goalId: string }>();
  const goalNo = goalId ? Number.parseInt(goalId, 10) : undefined;

  const form = useForm({
    resolver: zodResolver(milestoneNewSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const {
    formState: { errors, isSubmitting },
  } = form;

  async function onSubmit(data: z.infer<typeof milestoneNewSchema>) {
    if (!goalNo) return;

    const client = new PreBeApiClient();

    try {
      const response = await client.postApi(`/api/goals/${goalNo}/milestones`, {
        title: data.title,
        description: data.description,
        status: 'PLANNING', // 新規作成のため計画中とする。
      });

      if (response.ok) {
        toast('マイルストーンを作成しました。');
        navigate(PATH.goalDetail.build(goalNo));
      } else {
        toast('マイルストーンの作成に失敗しました。');
      }
    } catch (error) {
      toast('通信エラーが発生しました。');
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-3">
        <div>
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight">
            マイルストーン作成
          </h2>
          <blockquote className="border-l-2 pl-6">
            目標を達成するためのステップ（マイルストーン）を追加しましょう。
          </blockquote>
        </div>
        <FieldGroup>
          <Controller
            name={'title'}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="title">
                  <h3 className="text-xl">タイトル</h3>
                </FieldLabel>
                <p className="text-sm">
                  何を達成するのかを簡潔に記入してください。
                </p>
                <Input
                  {...field}
                  id="title"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="プログラミングの基礎を習得する"
                />
                {fieldState.invalid && <FieldError errors={[errors.title]} />}
              </Field>
            )}
          />
          <Controller
            name={'description'}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="description">
                  <h3 className="text-xl">詳細</h3>
                </FieldLabel>
                <p className="text-sm">
                  具体的な内容や、達成条件を記入してください。
                </p>

                <InputGroup>
                  <InputGroupTextarea
                    {...field}
                    id="description"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ruby on Railsのチュートリアルを完走し、基本的なCRUD操作ができるようになる。"
                  />
                  <InputGroupAddon align="block-end">
                    <InputGroupText className="tabular-nums">
                      {field.value.length}/8192 characters
                    </InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[errors.description]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <div className="space-y-2">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => goalNo && navigate(PATH.goalDetail.build(goalNo))}
          >
            キャンセル
          </Button>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? '作成中...' : '作成する'}
          </Button>
        </div>
      </div>
    </form>
  );
};
