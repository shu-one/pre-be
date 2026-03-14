import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { goalEditSchema } from '@/shema/goals';
import { toast } from 'sonner';
import { z } from 'zod';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/atoms/field';
import { Input } from '@/components/atoms/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@/components/atoms/input-group';
import { useNavigate, useParams } from 'react-router-dom';
import { useGoalQuery } from '@/hooks/useGoalQuery';
import { useGoalStatusQuery } from '@/hooks/useGoalStatusQuery';
import { PATH } from '@/routes/paths';
import { Button } from '@/components/atoms/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/atoms/select';
import { useGoalMutate } from '@/hooks/useGoalMutate';

export const GoalEditContent = () => {
  const { goalId } = useParams<{ goalId: string }>();
  const goalNo = goalId ? Number.parseInt(goalId, 10) : undefined;
  const { data: goal, isLoading: isLoadingGoal } = useGoalQuery({
    goal_no: goalNo ?? 0,
  });

  const { data: goalStatus, isLoading: isLoadingGoalStatus } =
    useGoalStatusQuery();

  const form = useForm({
    resolver: zodResolver(goalEditSchema),
    defaultValues: {
      title: goal?.title ?? '',
      description:
        goal?.description ??
        '【具体的にどうなりたいのか】\n\n【なぜなりたいのか】\n\n【現状について】\n\n ',
      status: goal?.status ?? 'IDEA',
    },
  });

  const navigate = useNavigate();

  const {
    formState: { errors, isSubmitting },
  } = form;

  const mutation = useGoalMutate({ goalNo: Number.parseInt(goalId!, 10) });

  async function onSubmit(data: z.infer<typeof goalEditSchema>) {
    try {
      await mutation.mutateAsync(data);
      navigate(PATH.goalDetail.build(Number.parseInt(goalId!, 10)));
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast('通信エラーが発生しました。');
    }
  }

  const statusItems = goalStatus
    ?.entries()
    .toArray()
    .map((value) => {
      return { label: value[1], value: value[0] };
    });

  if (isLoadingGoal || isLoadingGoalStatus) {
    return <div>Loading...</div>;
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
          <Controller
            name={'status'}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="status">
                  <h3 className="text-xl">ステータス</h3>
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    aria-invalid={fieldState.invalid}
                    className="min-w-30"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="item-aligned">
                    {statusItems!.map((status) => (
                      <SelectItem value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError errors={[errors.status]} />}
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
