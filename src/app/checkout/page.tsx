"use client";

import {
  PaymentMethod,
  PaymentMethodCard,
} from "@/components/checkout/PaymentMethodCard";
import { SelectInstallments } from "@/components/checkout/SelectInstallments";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import {
  CreateBoletoChargeDocument,
  CreateCreditCardChargeDocument,
  CreateCustomerDocument,
  CreatePixChargeDocument,
  GetProductInfoDocument,
} from "@/gql/graphql";
import { formatCurrencyBrazilianReal } from "@/utils/formatCurrencyBrazilianReal";
import { useMutation } from "@apollo/client";
import { useSuspenseQuery } from "@apollo/experimental-nextjs-app-support/ssr";
import { LockClosedIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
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
    complement: z.string().optional().default(""),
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
  const params = useSearchParams();
  const router = useRouter();

  const [isClient, setIsClient] = useState(false);
  const { data: productInfoData } = useSuspenseQuery(GetProductInfoDocument);
  const [createCustomer] = useMutation(CreateCustomerDocument);
  const [createCreditCardCharge] = useMutation(CreateCreditCardChargeDocument);
  const [createPixCharge] = useMutation(CreatePixChargeDocument);
  const [createBoletoCharge] = useMutation(CreateBoletoChargeDocument);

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

  async function handleFormSubmit(formData: FormData) {
    try {
      const customerFullName = `${formData.name} ${formData.surname}`;
      const ticket = params.get("ticket");

      const { data: createCustomerData } = await createCustomer({
        variables: {
          input: {
            name: customerFullName,
            email: formData.email,
            mobilePhone: formData.phone,
            cpfCnpj: formData.cpf,
            postalCode: formData.cep,
            address: formData.address,
            addressNumber: formData.number,
            complement: formData.complement,
            province: formData.neighborhood,
            observations: [ticket || "", ""].join(":"),
          },
        },
      });

      const customerId = createCustomerData?.createCustomer.customer.id;

      if (!customerId) {
        toast.error("Erro ao cadastrar cliente");

        return;
      }

      if (formData.paymentMethod === "credit_card") {
        const { data: createCreditCardChargeData } =
          await createCreditCardCharge({
            variables: {
              input: {
                amount: productInfoData.getProductInfo.productInfo.value,
                creditCardHolderInfo: {
                  name: customerFullName,
                  email: formData.email,
                  cpfCnpj: formData.cpf.replace(/\D/g, ""),
                  postalCode: formData.cep.replace(/\D/g, ""),
                  addressNumber: formData.number,
                  addressComplement: formData.complement,
                  phone: "",
                  mobilePhone: formData.phone.replace(/\D/g, ""),
                },
                creditCard: {
                  holderName: formData.creditCardHolderName!,
                  number: formData.creditCardNumber!.replace(/\s/g, "")!,
                  expiryMonth: formData.creditCardExpiryDate!.split("/").at(0)!,
                  expiryYear:
                    "20" + formData.creditCardExpiryDate!.split("/").at(1)!,
                  ccv: formData.creditCardCVC!,
                },
                customerId,
                installmentCount: formData.creditCardInstallments,
              },
            },
          });

        if (
          createCreditCardChargeData?.createCreditCardCharge.charge.status ===
          "CONFIRMED"
        ) {
          toast("Pagamento realizado com sucesso!");
          router.push("/checkout/order/success");
        }
      } else if (formData.paymentMethod === "pix") {
        const { data: createPixChargeData } = await createPixCharge({
          variables: {
            input: {
              amount: productInfoData.getProductInfo.productInfo.value,
              customerId,
            },
          },
        });

        const paymentId = createPixChargeData?.createPixCharge.charge.id;

        if (paymentId) {
          toast("Pedido gerado! Realize o pagamento");

          router.push("/checkout/order/p/" + paymentId);
        }
      } else {
        // boleto
        const { data: createBoletoChargeData } = await createBoletoCharge({
          variables: {
            input: {
              amount: productInfoData.getProductInfo.productInfo.value,
              customerId,
            },
          },
        });

        const paymentId = createBoletoChargeData?.createBoletoCharge.charge.id;

        if (paymentId) {
          toast("Pedido gerado! Realize o pagamento");

          router.push("/checkout/order/b/" + paymentId);
        }
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message);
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
        <h1 className="text-2xl uppercase font-semibold font-ibm-plex-sans">
          Pagamento
        </h1>
      </header>
      <div className="max-w-5xl w-full p-4 md:p-12 lg:p-24">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <FormProvider {...subscribe}>
            <div className="flex flex-col gap-10">
              <div className="form__section">
                <aside className="font-ibm-plex-sans">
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
                      defaultValue={params.get("cpf") || ""}
                    />
                    <Input
                      id="phone"
                      name="phone"
                      label="Telefone"
                      placeholder="(11) 99876-5432"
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
                <aside className="font-ibm-plex-sans">
                  <small>02</small>
                  <h2>Endereço</h2>
                </aside>
                <fieldset>
                  <div className="py-7 w-full grid gap-4">
                    <div className="grid grid-flow-col gap-4 grid-cols-3">
                      <Input
                        id="address"
                        name="address"
                        label="Endereço"
                        placeholder="Avanida Paulista"
                        rootClassName="col-span-2"
                      />
                      <Input
                        id="number"
                        name="number"
                        label="Número"
                        rootClassName="col-span-1"
                      />
                    </div>
                    <div className="w-full grid grid-flow-col gap-4 grid-cols-3">
                      <Input
                        id="neighborhood"
                        name="neighborhood"
                        label="Bairro"
                        placeholder="Bela Vista"
                        rootClassName="col-span-2"
                      />
                      <Input
                        id="cep"
                        name="cep"
                        label="CEP"
                        placeholder="12345-012"
                        type="tel"
                        mask="99999-999"
                        rootClassName="col-span-1"
                      />
                    </div>
                    <div className="w-full grid grid-flow-col gap-4">
                      <Input
                        id="complement"
                        name="complement"
                        label="Complemento"
                      />
                    </div>
                  </div>
                </fieldset>
              </div>
              <div className="form__section">
                <aside className="font-ibm-plex-sans">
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
                          amount={
                            productInfoData.getProductInfo.productInfo.value
                          }
                          installments={
                            productInfoData.getProductInfo.productInfo
                              .maxInstallmentCount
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
                <aside className="font-ibm-plex-sans"></aside>
                <fieldset>
                  <Button loading={isSubmitting}>
                    Pagar —{" "}
                    {formatCurrencyBrazilianReal(
                      productInfoData.getProductInfo.productInfo.value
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
