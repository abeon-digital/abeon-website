"use client";

import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import z from "zod";

const checkoutFormValidation = z.object({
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
});

type FormData = z.infer<typeof checkoutFormValidation>;

export default function CheckoutPage() {
  const [isClient, setIsClient] = useState(false);
  const subscribe = useForm<FormData>({
    resolver: zodResolver(checkoutFormValidation),
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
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
        <h1 className="text-4xl font-bold uppercase font-bebas-neue tracking-widest font-bebas-neue">
          Pagamento
        </h1>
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
                  <div className="py-7 grid grid-flow-col gap-4 grid-cols-2 md:grid-cols-2">
                    <Input
                      id="name"
                      name="name"
                      label="Nome"
                      placeholder="Julia"
                    />
                    <Input
                      id="surname"
                      name="surname"
                      label="Sobrenome"
                      placeholder="Nakamura"
                    />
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
                  <div className="py-7 grid gap-4">
                    <Input
                      id="email"
                      name="email"
                      label="E-mail"
                      placeholder="julia@exemplo.com"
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
                  <div className="py-7 w-full grid gap-4 md:grid-cols-2">
                    <Input
                      id="address"
                      name="address"
                      label="Endereço"
                      placeholder="Avenida Paulista"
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
                        placeholder="150"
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
                <aside></aside>
                <fieldset>
                  <Button loading={isSubmitting}>Pagar — R$59,90</Button>
                </fieldset>
              </div>
            </div>
          </FormProvider>
        </form>
      </div>
    </main>
  );
}
