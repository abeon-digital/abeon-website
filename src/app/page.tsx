"use client";

import { Header } from "@/components/Nav";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col items-center">
        <div className="max-w-5xl min-h-[calc(100vh-80px)] w-full flex items-center justify-center text-sm">
          <div className="text-center flex flex-col gap-2">
            <h1 className="font-bold font-ibm-plex-sans text-xl md:text-2xl">
              ABEON curso de reciclagem de CNH
            </h1>
            <h2 className="text-lg">Em breve</h2>
          </div>
        </div>
      </main>
    </>
  );
}
