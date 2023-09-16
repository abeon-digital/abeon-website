"use client";

import { LoginForm } from "@/components/form/LoginForm";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Login() {
  const { push } = useRouter();
  const searchParams = useSearchParams();

  const [isClient, setIsClient] = useState(false);

  const next = searchParams.get("next");

  function handleSuccessLogin() {
    if (typeof next === "string") {
      push(next);
    } else {
      push("/");
    }
  }

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-white dark:bg-zinc-950">
      <div className="max-w-5xl w-full items-center justify-center flex flex-col">
        <header className="mb-10 text-center">
          <h1 className="text-2xl font-bold">Entrar</h1>
          <h2 className="text-zinc-600 dark:text-zinc-400">
            Informe a senha para acessar o painel
          </h2>
        </header>
        <LoginForm onSuccess={handleSuccessLogin} />
      </div>
    </main>
  );
}
