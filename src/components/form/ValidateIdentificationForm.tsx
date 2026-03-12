"use client";

import { ValidateStudentDocument } from "@/gql/graphql";
import { useSuspenseQuery } from "@apollo/experimental-nextjs-app-support/ssr";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ComponentProps, useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { tv } from "tailwind-variants";
import { z } from "zod";
import { CoursePrice } from "../CoursePrice";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Select } from "../common/Select";

const formClassName = tv({
  base: "bg-white rounded-2xl w-full h-full flex flex-col items-center justify-center lg:max-w-xl gap-10 p-4 lg:p-8 py-12",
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
        <CoursePrice />
        <fieldset className="grid gap-6 w-full">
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
        <Button loading={isSubmitting} className="lg:w-full">
          Matricular agora
        </Button>
        <figure className="relative h-6 w-[300px]">
          <Image
            src="/icons/payment-methods.svg"
            layout="fill"
            alt="Payment methods"
          />
        </figure>
      </FormProvider>
    </form>
  );
}

const STATES = {
  //RS: "Rio Grande do Sul",
  SC: "Santa Catarina",
};

const COURSES: Record<string, { label: string; disabled?: boolean }> = {
  Reciclagem: {
    label: "Reciclagem de CNH",
  },
};
