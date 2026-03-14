import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { sessionSchema } from '@/shema/session';
import { zodResolver } from '@hookform/resolvers/zod';
import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/atoms/card';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/atoms/field';
import { Input } from '@/components/atoms/input';
import { Button } from '@/components/atoms/button';
import { toast } from 'sonner';
import { PATH } from '@/routes/paths';

export const SessionNewPage = () => {
  const form = useForm<z.infer<typeof sessionSchema>>({
    resolver: zodResolver(sessionSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const {
    formState: { errors, isSubmitting },
  } = form;

  async function onSubmit(data: z.infer<typeof sessionSchema>) {
    const client = new PreBeApiClient();

    try {
      const response = await client.postApi('/session', {
        email: data.email,
        password: data.password,
      });

      if (response.ok) {
        window.location.href = '/';
      } else {
        toast('ログインに失敗しました。');
      }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast('通信エラーが発生しました。');
    }
  }

  return (
    <div
      className={
        'flex flex-col items-center justify-center bg-gray-200  min-h-screen'
      }
    >
      <div className={'p-8'}>
        <img
          src={'/prebe_logo.png'}
          className={'w-448 h-24 object-contain'}
          alt={'prebe_logo.png'}
        />
      </div>
      <Card className="mx-auto w-full max-w-md">
        <CardHeader>
          <CardTitle>ログイン</CardTitle>
          <CardDescription>
            ※ アカウントを作成していない場合は
            <a href={PATH.accountsNew.path} className={'text-blue-500'}>
              会員登録
            </a>
            を行ってください。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FieldGroup>
              <Controller
                name={'email'}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="email">メールアドレス</FieldLabel>
                    <Input
                      {...field}
                      id="email"
                      type="email"
                      aria-invalid={fieldState.invalid}
                      placeholder="メールアドレス"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[errors.email]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name={'password'}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="password">パスワード</FieldLabel>
                    <Input
                      {...field}
                      id="password"
                      type="password"
                      aria-invalid={fieldState.invalid}
                      placeholder="パスワード"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[errors.password]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'ログイン中...' : 'ログイン'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
