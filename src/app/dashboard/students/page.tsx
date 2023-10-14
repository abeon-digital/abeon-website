"use client";

import { SearchInput } from "@/components/common/SearchInput";
import { NavigationButton } from "@/components/common/table/NavigationButton";
import { TableHead } from "@/components/common/table/TableHead";
import { StudentsTableRow } from "@/components/pages/students/StudentsTableRow";
import {
  SearchCustomersDocument,
  SearchCustomersResponse,
} from "@/gql/graphql";
import useIsAuth from "@/utils/useIsAuth";
import { useSuspenseQuery } from "@apollo/experimental-nextjs-app-support/ssr";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import z from "zod";

const searchFormValidation = z.object({
  search: z.string().optional(),
});

type FormData = z.infer<typeof searchFormValidation>;

const ITEMS_PER_PAGE = 20;

export const revalidate = 10;

export default function StudentsPage() {
  useIsAuth();

  const [isClient, setIsClient] = useState(false);
  const [page, setPage] = useState(1);
  const [tableData, setTableData] = useState<
    SearchCustomersResponse | null | undefined
  >(null);
  const { refetch: searchCustomers } = useSuspenseQuery(
    SearchCustomersDocument,
    {
      variables: {
        input: {
          page,
          query: "",
        },
      },
      skip: true,
    }
  );
  const subscribe = useForm<FormData>({
    resolver: zodResolver(searchFormValidation),
  });

  const { handleSubmit, watch } = subscribe;
  const formData = watch();
  const pages = Math.ceil((tableData?.customersCount || 0) / ITEMS_PER_PAGE);

  const handleSearchCustomers = useCallback(
    async (data: FormData, customPage?: number) => {
      try {
        const { data: responseData } = await searchCustomers({
          input: {
            page: customPage ?? page,
            query: data.search ?? "",
          },
        });

        if (customPage) {
          setPage(customPage);
        }

        setTableData(responseData?.searchCustomers);
      } catch (error) {
        console.error(error);
      }
    },
    [page, searchCustomers]
  );

  function handleNavigate(direction: string) {
    switch (direction) {
      case "navigate_start": {
        setPage(1);
        break;
      }
      case "navigate_previous": {
        setPage((currentPage) => currentPage - 1);
        break;
      }
      case "navigate_next": {
        setPage((currentPage) => currentPage + 1);
        break;
      }
      case "navigate_end": {
        setPage(pages);
        break;
      }
    }
  }

  useEffect(() => {
    handleSearchCustomers(formData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  useEffect(() => {
    if (!isClient) {
      handleSearchCustomers(formData);
    }
    setIsClient(true);
  }, [handleSearchCustomers, formData, isClient]);

  if (!isClient) {
    return null;
  }

  return (
    <main className="flex min-h-screen items-center flex-col p-24 bg-white dark:bg-zinc-950 w-full">
      <div className="max-w-7xl w-full">
        <header className="mb-5">
          <h1 className="text-2xl font-bold">Alunos</h1>
        </header>
        <nav className="mb-10 flex flex-row justify-between">
          <form
            onSubmit={handleSubmit((data) => handleSearchCustomers(data, 1))}
          >
            <FormProvider {...subscribe}>
              <SearchInput type="text" name="search" id="search" />
            </FormProvider>
          </form>
          <aside className="flex items-center justify-center">
            <span>
              <b>
                {tableData?.customersCount !== 0
                  ? tableData?.customersCount
                  : "nenhum"}
              </b>{" "}
              {tableData?.customersCount || 0 > 1 ? "resultados" : "resultado"}
            </span>
          </aside>
        </nav>
        <table className="w-full border-separate border-spacing-0 overflow-x-auto">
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
            {tableData?.customers.map((customer, index) => (
              <StudentsTableRow
                key={customer.id}
                customer={customer}
                onCertificateSuccess={searchCustomers}
                rounded={index + 1 === tableData?.customers.length}
              />
            ))}
          </tbody>
        </table>
        <footer className="w-full flex items-center justify-end gap-6 mt-4">
          <div>
            <small className="font-medium">
              página {page} de {pages}
            </small>
          </div>
          <nav className="flex flex-row gap-2">
            <NavigationButton
              disabled={page === 1}
              direction="navigate_start"
              onClick={() => handleNavigate("navigate_start")}
            />
            <NavigationButton
              disabled={page === 1}
              direction="navigate_previous"
              onClick={() => handleNavigate("navigate_previous")}
            />
            <NavigationButton
              direction="navigate_next"
              disabled={page === pages}
              onClick={() => handleNavigate("navigate_next")}
            />
            <NavigationButton
              direction="navigate_end"
              disabled={page === pages}
              onClick={() => handleNavigate("navigate_end")}
            />
          </nav>
        </footer>
      </div>
    </main>
  );
}
