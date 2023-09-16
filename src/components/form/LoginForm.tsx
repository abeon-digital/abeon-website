"use client";

import { AuthenticateDocument } from "@/gql/graphql";
import { useMutation } from "@apollo/client";
import { LockClosedIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import z from "zod";
import { Button } from "../common/Button";
import { Input } from "../common/Input";

const loginFormValidation = z.object({
  password: z.string().min(3, "Digite a senha"),
});

type FormData = z.infer<typeof loginFormValidation>;

export const revalidate = 10;

type LoginFormProps = {
  onSuccess?: VoidFunction;
};

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [authenticate] = useMutation(AuthenticateDocument);

  const subscribe = useForm<FormData>({
    resolver: zodResolver(loginFormValidation),
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
  } = subscribe;

  async function handleFormSubmit({ password }: FormData) {
    try {
      const { data } = await authenticate({
        variables: {
          input: {
            password,
          },
        },
      });

      const token = data?.authenticate.token;

      if (token) {
        window.localStorage.setItem("accessToken", token);
      }

      const errorMessage = data?.authenticate.error?.message;

      if (errorMessage) {
        toast.error(errorMessage);
      } else {
        toast("🦄 Acesso concedido!");
        onSuccess?.();
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="w-full max-w-xs">
      <FormProvider {...subscribe}>
        <Input
          name="password"
          id="password"
          type="password"
          startIcon={LockClosedIcon}
          placeholder="Senha"
        />
        <Button loading={isSubmitting} className="mt-4 lg:w-full">
          Entrar
        </Button>
      </FormProvider>
    </form>
  );
}
