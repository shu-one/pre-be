import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { milestoneEditSchema } from '@/shema/milestones';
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
import { useMilestoneQuery } from '@/hooks/useMilestoneQuery';
import { useMilestoneStatusQuery } from '@/hooks/useMilestoneStatusQuery';
import { useMilestoneMutate } from '@/hooks/useMilestoneMutate';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/atoms/select';
import { useEffect } from 'react';

export const MilestoneEditContent = () => {
  const navigate = useNavigate();
  const { goalId, milestoneId } = useParams<{
    goalId: string;
    milestoneId: string;
  }>();
  const goalNo = goalId ? Number.parseInt(goalId, 10) : undefined;
  const milestoneNo = milestoneId
    ? Number.parseInt(milestoneId, 10)
    : undefined;

  const { data: milestone, isLoading: isLoadingMilestone } = useMilestoneQuery({
    goal_no: goalNo ?? 0,
    milestone_no: milestoneNo ?? 0,
  });

  const { data: milestoneStatuses, isLoading: isLoadingMilestoneStatuses } =
    useMilestoneStatusQuery();

  const mutation = useMilestoneMutate({
    goal_no: goalNo ?? 0,
    milestone_no: milestoneNo ?? 0,
  });

  const form = useForm({
    resolver: zodResolver(milestoneEditSchema),
    defaultValues: {
      title: '',
      description: '',
      status: '',
    },
  });

  const {
    formState: { errors, isSubmitting },
    reset,
  } = form;

  useEffect(() => {
    if (milestone) {
      reset({
        title: milestone.title,
        description: milestone.description,
        status: milestone.status,
      });
    }
  }, [milestone, reset]);

  async function onSubmit(data: z.infer<typeof milestoneEditSchema>) {
    if (!goalNo || !milestoneNo) return;

    try {
      await mutation.mutateAsync(data);
      toast('マイルストーンを更新しました。');
      navigate(PATH.goalDetail.build(goalNo));
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast('通信エラーが発生しました。');
    }
  }

  if (isLoadingMilestone || isLoadingMilestoneStatuses) {
    return <div>Loading...</div>;
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-3">
        <div>
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight">
            マイルストーン編集
          </h2>
          <blockquote className="border-l-2 pl-6">
            マイルストーンの内容やステータスを更新しましょう。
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
                    {milestoneStatuses?.map((status) => (
                      <SelectItem key={status.code} value={status.code}>
                        {status.display_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError errors={[errors.status]} />}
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
            {isSubmitting ? '更新中...' : '更新する'}
          </Button>
        </div>
      </div>
    </form>
  );
};
