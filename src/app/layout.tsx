import { ApolloWrapper } from "@/providers/ApolloProvider";
import type { Metadata } from "next";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { poppins } from "./style/fonts";
import "./style/globals.css";

export const metadata: Metadata = {
  title: "Abeon - Cursos de transito",
  description: "Curso on-line de reciclagem de CNH - EAD",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <body className={`${poppins.className} overflow-x-hidden`}>
        <ApolloWrapper>{children}</ApolloWrapper>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}
