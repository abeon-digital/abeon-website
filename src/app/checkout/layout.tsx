import { Header } from "@/components/Nav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Abeon - Checkout",
  description: "Educação Digital",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
