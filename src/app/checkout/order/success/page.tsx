"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";
import { useWindowSize } from "react-use";

export default function OrderSuccessPage() {
  const { width, height } = useWindowSize();
  const [run, setRun] = useState(false);

  console.log({
    width,
    height,
  });

  useEffect(
    function runConfettiAfterComponentIsMounted() {
      if (!run) {
        setRun(true);
      }
    },
    [run, width, height]
  );

  return (
    <main className="flex min-h-[calc(100vh-84px)] items-center flex-col bg-white dark:bg-zinc-950 w-full overflow-x-hidden">
      {run ? (
        <ReactConfetti
          recycle={false}
          numberOfPieces={500}
          tweenDuration={10000}
          width={width}
          height={height}
        />
      ) : null}
      <header className="flex items-center justify-center w-full bg-zinc-100 dark:bg-black py-12">
        <h1 className="text-2xl uppercase font-semibold font-ibm-plex-sans">
          Pagamento concluído!
        </h1>
      </header>
      <section className="max-w-5xl w-full min-h-[calc(100vh-208px)] flex flex-col gap-4 items-center justify-center p-4 md:p-12 lg:p-24">
        <p className="text-2xl font-semibold font-ibm-plex-sans max-w-md text-center mb-6">
          Você recebeu as instruções no seu e-mail! Por favor, verifique sua
          caixa de entrada ou spam para acessar o ambiente do curso!
        </p>
      </section>
    </main>
  );
}
