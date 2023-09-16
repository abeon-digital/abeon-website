"use client";

import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import z from "zod";

const checkoutFormValidation = z.object({
  name: z.string().min(2, "Insira seu nome"),
  surname: z.string().min(2, "Insira seu sobrenome"),
  address: z.string().min(2, "Insira seu endereço"),
});

type FormData = z.infer<typeof checkoutFormValidation>;

export default function CheckoutPage() {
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

  return (
    <main className="flex min-h-screen items-center flex-col bg-white dark:bg-zinc-950 w-full">
      <header className="flex items-center justify-center w-full bg-zinc-100 dark:bg-zinc-900 py-12">
        <h1 className="text-4xl font-bold uppercase font-bebas-neue tracking-widest font-bebas-neue">
          Pagamento
        </h1>
      </header>
      <div className="max-w-5xl w-full p-4 md:p-12 lg:p-24">
        <form>
          <FormProvider {...subscribe}>
            <div className="flex flex-col gap-10">
              <div className="form__section">
                <aside>
                  <small>01</small>
                  <h2>Dados pessoais</h2>
                </aside>
                <fieldset>
                  <div className="py-4 grid gap-4 md:grid-cols-2">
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
                  <div className="grid gap-4 md:grid-cols-2">
                    <Input
                      id="email"
                      name="email"
                      label="E-mail"
                      placeholder="julia@exemplo.com"
                    />
                    <Input
                      id="phone"
                      name="phone"
                      label="Telefone"
                      placeholder="(11) 9987 6543"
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
                  <div className="py-4 w-full grid gap-4 md:grid-cols-3">
                    <Input
                      id="address"
                      name="address"
                      label="Endereço"
                      placeholder="Av. Paulista"
                      rootClassName="md:col-span-2"
                    />
                    <Input
                      id="number"
                      name="number"
                      label="Número"
                      placeholder="150"
                      rootClassName="md:col-span-1"
                    />
                  </div>
                </fieldset>
              </div>
              <div className="form__section">
                <aside></aside>
                <fieldset>
                  <Button>Realizar pagamento</Button>
                </fieldset>
              </div>
            </div>
          </FormProvider>
        </form>
      </div>
    </main>
  );
}
