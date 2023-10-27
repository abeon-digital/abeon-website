"use client";

import { ValidateStudentDocument } from "@/gql/graphql";
import { useSuspenseQuery } from "@apollo/experimental-nextjs-app-support/ssr";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ComponentProps, useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { tv } from "tailwind-variants";
import { z } from "zod";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Select } from "../common/Select";

const formClassName = tv({
  base: "p-8 bg-white rounded-md lg:min-w-[24rem]",
});

const validateIdentificationFormValidation = z.object({
  identification: z.string(),
  state: z.string().default("RS"),
  course: z.string().default("Reciclagem"),
});

type FormData = z.infer<typeof validateIdentificationFormValidation>;

type ValidateIdentificationFormProps = ComponentProps<"form"> & {};

export function ValidateIdentificationForm({
  className,
  ...props
}: ValidateIdentificationFormProps) {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  const { refetch: validateIdentification } = useSuspenseQuery(
    ValidateStudentDocument,
    {
      skip: true,
    }
  );

  const subscribe = useForm<FormData>({
    resolver: zodResolver(validateIdentificationFormValidation),
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = subscribe;

  async function handleFormSubmit(formData: FormData) {
    const rawIdentification = formData.identification.replace(/[^0-9]/g, "");

    try {
      const { data: responseData } = await validateIdentification({
        input: {
          identification: rawIdentification,
        },
      });

      const validateStudentData = responseData?.validateStudent;
      const errorMessage = validateStudentData?.error?.message;

      if (errorMessage) {
        toast.error(errorMessage);
      } else {
        toast("Verificado");
        router.push(
          `/checkout?ticket=${validateStudentData?.ticket}&cpf=${rawIdentification}`
        );
      }
    } catch (error) {
      toast.error("Erro durante validação");
    }
  }

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className={formClassName({ className })}
      {...props}
    >
      <FormProvider {...subscribe}>
        <fieldset className="grid gap-2">
          <Select
            label="Estado"
            rootClassName="items-start"
            className="w-full lg:w-full"
            name="state"
            id="state"
            options={Object.entries(STATES).map(([value, label]) => ({
              value,
              label,
            }))}
          />
          <Select
            label="Curso"
            rootClassName="items-start"
            className="w-full lg:w-full"
            name="course"
            id="course"
            options={Object.entries(COURSES).map(
              ([value, { label, disabled }]) => ({
                value,
                label,
                disabled,
              })
            )}
          />
          <Input
            name="identification"
            id="identification"
            label="CPF"
            placeholder="000.000.000-00"
            mask="999.999.999-99"
            type="tel"
            rootClassName="items-start"
            wrapperClassName="w-full"
          />
        </fieldset>
        <Button loading={isSubmitting} className="mt-9 lg:w-full flex-1">
          Matricular agora
        </Button>
      </FormProvider>
    </form>
  );
}

const STATES = {
  RS: "Rio Grande do Sul",
};

const COURSES: Record<string, { label: string; disabled?: boolean }> = {
  Reciclagem: {
    label: "Reciclagem de CNH",
  },
};
