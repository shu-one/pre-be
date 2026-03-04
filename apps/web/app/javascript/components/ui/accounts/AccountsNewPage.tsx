import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { accountSchema } from '@/shema/accounts';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/atoms/card';
import { toast } from 'sonner';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/atoms/field';
import { Input } from '@/components/atoms/input';
import { Button } from '@/components/atoms/button';
import { useEffect } from 'react';

export const AccountsNewPage = () => {
  const form = useForm<z.infer<typeof accountSchema>>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      email: '',
      password: '',
      passwordConfirm: '',
      username: '',
    },
  });

  const {
    formState: { errors, isSubmitting },
  } = form;

  useEffect(() => {
    console.log('isSubmitting:', isSubmitting);
    console.log('errors:', errors);
  }, [isSubmitting]);

  async function onSubmit(data: z.infer<typeof accountSchema>) {
    const csrfToken =
      document
        .querySelector('meta[name="csrf-token"]')
        ?.getAttribute('content') || '';

    try {
      console.log('Sending registration request with data:', data);

      const response = await fetch('/accounts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
        },
        body: JSON.stringify({
          account: {
            email: data.email,
            password: data.password,
            password_confirmation: data.passwordConfirm,
            name: data.username,
          },
        }),
      });

      console.log('Response:', response);

      if (response.ok || response.redirected) {
        window.location.href = '/';
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('Registration failed:', errorData);
        toast('アカウント登録に失敗しました。');
      }
    } catch (error) {
      console.error('Error during registration:', error);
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
          <CardTitle>会員登録</CardTitle>
          <CardDescription>
            ※ 登録済みのアカウントがある場合はログイン画面からご利用ください。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FieldGroup>
              <Controller
                name={'username'}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="username">ユーザー名</FieldLabel>
                    <Input
                      {...field}
                      id="username"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="ユーザー名"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[errors.username]} />
                    )}
                  </Field>
                )}
              />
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
              <Controller
                name={'passwordConfirm'}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="passwordConfirm">
                      パスワード（確認）
                    </FieldLabel>
                    <Input
                      {...field}
                      id="passwordConfirm"
                      type="password"
                      aria-invalid={fieldState.invalid}
                      placeholder="パスワード"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[errors.passwordConfirm]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? '登録中...' : '登録する'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
