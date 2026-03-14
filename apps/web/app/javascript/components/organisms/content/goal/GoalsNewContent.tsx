import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { goalNewSchema } from '@/shema/goals';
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

export const GoalsNewContent = () => {
  const form = useForm({
    resolver: zodResolver(goalNewSchema),
    defaultValues: {
      title: '',
      description:
        '【具体的にどうなりたいのか】\n\n【なぜなりたいのか】\n\n【現状について】\n\n ',
    },
  });

  const {
    formState: { errors, isSubmitting },
  } = form;

  async function onSubmit(data: z.infer<typeof goalNewSchema>) {
    const client = new PreBeApiClient();

    try {
      const response = await client.postApi('/api/goals/', {
        title: data.title,
        description: data.description,
        status: 'IDEA', // 新規作成のため構想段階とする。
      });

      if (response.ok) {
        window.location.href = '/'; // TODO 作成した目標の詳細ページに遷移するように変更する
      } else {
        toast('目標の作成に失敗しました。');
      }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast('通信エラーが発生しました。');
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-3">
        <div>
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight">
            目標設定
          </h2>
          <blockquote className="border-l-2 pl-6">
            新しい目標を設定しましょう。
            <br />
            「何になりたいのか」をベースにできるだけ高い目標を設定しましょう。
            <br />
            「どうやってなるか」はマイルストーンを設定する中で決められます。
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
                  「何になりたいのか」を記入してください。
                </p>
                <Input
                  {...field}
                  id="title"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Pre Be のプロダクトマネージャになる。"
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
                <FieldLabel htmlFor="title">
                  <h3 className="text-xl">詳細</h3>
                </FieldLabel>
                <p className="text-sm">
                  できれば「なぜなりたいのか」「なりたいものの説明」「理想として具体的にどうなりたいのか」「今はどうなのか」を含めて記入してください。
                </p>

                <InputGroup>
                  <InputGroupTextarea
                    {...field}
                    id="description"
                    aria-invalid={fieldState.invalid}
                    placeholder={
                      '例:\n' +
                      '【なぜなりたいのか】\n' +
                      '・もっと Pre Be に関わりたいし、業務経験も深めて生きたい。\n' +
                      '【Pre Be とは】\n' +
                      '・PreBe は「なりたい自分」をかなえるための TOBE リスト管理 Web アプリである。\n' +
                      '【現状について】\n' +
                      '・今は開発メンバーとして3年の経験がある。'
                    }
                  />
                  <InputGroupAddon align="block-end">
                    <InputGroupText className="tabular-nums">
                      {field.value.length}/1024 characters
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
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? '作成中...' : '作成する'}
        </Button>
      </div>
    </form>
  );
};
