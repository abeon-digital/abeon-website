"use client";

import { SearchInput } from "@/components/common/SearchInput";
import { TableHead } from "@/components/common/table/TableHead";
import { StudentsTableRow } from "@/components/pages/students/StudentsTableRow";
import { SearchCustomersDocument } from "@/gql/graphql";
import useIsAuth from "@/utils/useIsAuth";
import { useSuspenseQuery } from "@apollo/experimental-nextjs-app-support/ssr";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import z from "zod";

const searchFormValidation = z.object({
  search: z.string().optional(),
});

type FormData = z.infer<typeof searchFormValidation>;

export const revalidate = 10;

export default function StudentsPage() {
  useIsAuth();

  const subscribe = useForm<FormData>({
    resolver: zodResolver(searchFormValidation),
  });
  const { handleSubmit } = subscribe;
  const { refetch: searchCustomers, data } = useSuspenseQuery(
    SearchCustomersDocument,
    {
      variables: {
        input: {
          page: 1,
          query: "",
        },
      },
    }
  );

  async function handleSearchCustomers(data: FormData) {
    try {
      await searchCustomers({
        input: {
          page: 1,
          query: data.search ?? "",
        },
      });
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <main className="flex min-h-screen items-center flex-col p-24 bg-white dark:bg-zinc-950 w-full">
      <div className="max-w-7xl w-full">
        <header className="mb-5">
          <h1 className="text-2xl font-bold">Alunos</h1>
        </header>
        <nav className="mb-10 flex flex-row justify-between">
          <form onSubmit={handleSubmit(handleSearchCustomers)}>
            <FormProvider {...subscribe}>
              <SearchInput type="text" name="search" id="search" />
            </FormProvider>
          </form>
          <aside className="flex items-center justify-center">
            <span>
              <b>
                {data.searchCustomers.customersCount !== 0
                  ? data.searchCustomers.customersCount
                  : "nenhum"}
              </b>{" "}
              {data.searchCustomers.customersCount > 1
                ? "resultados"
                : "resultado"}
            </span>
          </aside>
        </nav>
        <table className="w-full border-separate border-spacing-0">
          <thead>
            <tr>
              <TableHead>Nome</TableHead>
              <TableHead>E-mail</TableHead>
              <TableHead>CPF</TableHead>
              <TableHead>Ticket</TableHead>
              <TableHead>Certificação</TableHead>
              <TableHead>Criado em</TableHead>
              <TableHead>Certificado em</TableHead>
              <TableHead className="flex items-center justify-center">
                Ações
              </TableHead>
            </tr>
          </thead>
          <tbody>
            {data?.searchCustomers.customers.map((customer, index) => (
              <StudentsTableRow
                key={customer.id}
                customer={customer}
                onCertificateSuccess={searchCustomers}
                rounded={index + 1 === data.searchCustomers.customers.length}
              />
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
