"use client";

import {
  PaymentMethod,
  PaymentMethodCard,
} from "@/components/checkout/PaymentMethodCard";
import { SelectInstallments } from "@/components/checkout/SelectInstallments";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { GetProductInfoDocument } from "@/gql/graphql";
import { formatCurrencyBrazilianReal } from "@/utils/formatCurrencyBrazilianReal";
import { useSuspenseQuery } from "@apollo/experimental-nextjs-app-support/ssr";
import { LockClosedIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import z from "zod";

const checkoutFormValidation = z
  .object({
    name: z.string().min(2, "Insira seu nome"),
    surname: z.string().min(2, "Insira seu sobrenome"),
    cpf: z.string().min(11, "Insira seu CPF"),
    email: z.string().min(3, "Insira seu e-mail").email("E-mail inválido"),
    phone: z.string().min(10, "Insira seu telefone"),
    cep: z.string().min(7, "Insira seu CEP"),
    address: z.string().min(2, "Informe seu endereço"),
    number: z.string().min(1, "Informe o número"),
    neighborhood: z.string().min(1, "Informe seu bairro"),
    complement: z.string().optional(),
    paymentMethod: z.string(),
    creditCardNumber: z.string().optional(),
    creditCardHolderName: z.string().optional(),
    creditCardCVC: z.string().optional(),
    creditCardExpiryDate: z.string().optional(),
    creditCardInstallments: z.number().default(1),
  })
  .superRefine(
    (
      {
        paymentMethod,
        creditCardNumber,
        creditCardHolderName,
        creditCardCVC,
        creditCardExpiryDate,
      },
      refinementContext
    ) => {
      if (paymentMethod === "credit_card") {
        if (!creditCardNumber) {
          refinementContext.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Informe o número do cartão",
            path: ["creditCardNumber"],
          });
        }
        if (!creditCardHolderName) {
          refinementContext.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Informe o nome do titular",
            path: ["creditCardHolderName"],
          });
        }
        if (!creditCardCVC) {
          refinementContext.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Informe o código",
            path: ["creditCardCVC"],
          });
        }
        if (!creditCardExpiryDate) {
          refinementContext.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Informe a data",
            path: ["creditCardExpiryDate"],
          });
        }
      }
    }
  );

type FormData = z.infer<typeof checkoutFormValidation>;

export default function CheckoutPage() {
  const [isClient, setIsClient] = useState(false);
  const { data } = useSuspenseQuery(GetProductInfoDocument);

  const subscribe = useForm<FormData>({
    resolver: zodResolver(checkoutFormValidation),
    defaultValues: {
      paymentMethod: "pix",
    },
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
    watch,
  } = subscribe;

  async function handleFormSubmit({ name }: FormData) {
    try {
      toast("🦄 Compra concluída!");
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <main className="flex min-h-screen items-center flex-col bg-white dark:bg-zinc-950 w-full">
      <header className="flex items-center justify-center w-full bg-zinc-100 dark:bg-black py-12">
        <h1 className="text-2xl uppercase font-semibold">Pagamento</h1>
      </header>
      <div className="max-w-5xl w-full p-4 md:p-12 lg:p-24">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <FormProvider {...subscribe}>
            <div className="flex flex-col gap-10">
              <div className="form__section">
                <aside>
                  <small>01</small>
                  <h2>Dados pessoais</h2>
                </aside>
                <fieldset>
                  <div className="py-6 grid grid-flow-col gap-4 grid-cols-2 md:grid-cols-2">
                    <Input id="name" name="name" label="Nome" />
                    <Input id="surname" name="surname" label="Sobrenome" />
                  </div>
                  <div className="grid grid-flow-col gap-4 grid-cols-2 md:grid-cols-2">
                    <Input
                      id="cpf"
                      name="cpf"
                      label="CPF"
                      placeholder="123.456.789-01"
                      mask="999.999.999-99"
                      type="tel"
                    />
                    <Input
                      id="phone"
                      name="phone"
                      label="Telefone"
                      placeholder="(11) 9987-6543"
                      mask="(99) 99999-9999"
                      type="tel"
                    />
                  </div>
                  <div className="py-6 grid gap-4">
                    <Input
                      id="email"
                      name="email"
                      label="E-mail"
                      type="email"
                    />
                  </div>
                </fieldset>
              </div>
              <div className="form__section">
                <aside>
                  <small>02</small>
                  <h2>Endereço</h2>
                </aside>
                <fieldset>
                  <div className="py-6 w-full grid gap-4 md:grid-cols-2">
                    <Input
                      id="address"
                      name="address"
                      label="Endereço"
                      placeholder="Avanida Paulista"
                    />
                    <Input
                      id="neighborhood"
                      name="neighborhood"
                      label="Bairro"
                      placeholder="Bela Vista"
                    />
                  </div>
                  <div className="pb-7 w-full grid gap-4 md:grid-cols-2">
                    <div className="grid grid-flow-col gap-4 grid-cols-2 md:grid-cols-2">
                      <Input
                        id="cep"
                        name="cep"
                        label="CEP"
                        placeholder="12345-012"
                        type="tel"
                        mask="99999-999"
                        rootClassName="grid-span-1"
                      />
                      <Input
                        id="number"
                        name="number"
                        label="Número"
                        rootClassName="grid-span-1"
                      />
                    </div>
                    <Input
                      id="complement"
                      name="complement"
                      label="Complemento"
                    />
                  </div>
                </fieldset>
              </div>
              <div className="form__section">
                <aside>
                  <small>03</small>
                  <h2>Meio de pagamento</h2>
                </aside>
                <fieldset>
                  <ul className="py-6 w-full grid gap-4 grid-cols-3">
                    {(
                      ["pix", "credit_card", "boleto"] as Array<PaymentMethod>
                    ).map((paymentMethod, index) => (
                      <li key={index}>
                        <PaymentMethodCard
                          id={`payment-method-${index}`}
                          name="paymentMethod"
                          method={paymentMethod}
                        />
                      </li>
                    ))}
                  </ul>
                  {watch("paymentMethod") === "credit_card" ? (
                    <div className="pb-7 w-full grid gap-4">
                      <div className="grid grid-flow-col gap-4 grid-cols-3">
                        <Input
                          id="creditCardNumber"
                          name="creditCardNumber"
                          label="Número do cartão"
                          placeholder=""
                          type="tel"
                          mask="9999 9999 9999 9999"
                          rootClassName="col-span-2"
                        />
                        <Input
                          id="creditCardExpiryDate"
                          name="creditCardExpiryDate"
                          label="Validade"
                          mask="99/99"
                          placeholder="05/30"
                          type="tel"
                          rootClassName="col-span-1"
                        />
                      </div>
                      <div className="grid grid-flow-col gap-4 grid-cols-3">
                        <Input
                          id="creditCardHolderName"
                          name="creditCardHolderName"
                          label="Nome do titular"
                          rootClassName="col-span-2"
                        />
                        <Input
                          id="creditCardCVC"
                          name="creditCardCVC"
                          label="CVC/CVV"
                          type="tel"
                          maxLength={4}
                          rootClassName="col-span-1"
                        />
                      </div>
                      <div className="grid grid-flow-col gap-4">
                        <SelectInstallments
                          onChangeSelect={(option) =>
                            setValue("creditCardInstallments", option)
                          }
                          label="Parcelas"
                          amount={data.getProductInfo.productInfo.value}
                          installments={
                            data.getProductInfo.productInfo.maxInstallmentCount
                          }
                        />
                      </div>
                    </div>
                  ) : null}
                  <div>
                    <span className="font-normal flex gap-1 items-center">
                      <LockClosedIcon className="h-4 w-4" />
                      <small className="text-base text-zinc-600 dark:text-zinc-500">
                        Protegido com criptografia SSL
                      </small>
                    </span>
                  </div>
                </fieldset>
              </div>
              <div className="form__section pb-10">
                <aside></aside>
                <fieldset>
                  <Button loading={isSubmitting}>
                    Pagar —{" "}
                    {formatCurrencyBrazilianReal(
                      data.getProductInfo.productInfo.value
                    )}
                  </Button>
                </fieldset>
              </div>
            </div>
          </FormProvider>
        </form>
      </div>
    </main>
  );
}
