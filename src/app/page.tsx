"use client";

import { SearchCustomersDocument } from "@/gql/graphql";
import { useQuery } from "@apollo/experimental-nextjs-app-support/ssr";

export default function Home() {
  const { refetch: searchCustomers } = useQuery(SearchCustomersDocument, {
    skip: true,
  });

  async function handleSearchCustomers() {
    const { data, errors } = await searchCustomers({
      input: {
        page: 1,
        query: "",
      },
    });

    console.log({ data, errors });
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        Home!
        <button onClick={handleSearchCustomers}>Buscar</button>
      </div>
    </main>
  );
}
