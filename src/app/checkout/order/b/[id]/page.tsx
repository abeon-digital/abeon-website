import { CopyToClipboardSection } from "@/components/checkout/CopyToClipboarsSection";
import { Button } from "@/components/common/Button";
import { PixIcon } from "@/components/icons/PixIcon";
import {
  GetBoletoBarcodeDocument,
  GetUniqueChargeDocument,
} from "@/gql/graphql";
import { getClient } from "@/lib/graphql/client";
import { formateBoletoExpirationDate } from "@/utils/formatDate";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

interface BoletoOrderPageParams {
  params: {
    id: string;
  };
}

interface BoletoOrderPageProps extends BoletoOrderPageParams {}

export default async function BoletoOrderPage({
  params: { id },
}: BoletoOrderPageProps) {
  const {
    data: {
      getUniqueCharge: { charge },
    },
  } = await getClient().query({
    query: GetUniqueChargeDocument,
    variables: {
      input: {
        chargeId: id,
      },
    },
  });

  const {
    data: {
      getBoletoBarcode: { boleto },
    },
  } = await getClient().query({
    query: GetBoletoBarcodeDocument,
    variables: {
      input: {
        chargeId: id,
      },
    },
  });

  const formattedExpiration = formateBoletoExpirationDate(charge.dueDate);

  return (
    <main className="flex min-h-screen items-center flex-col bg-white dark:bg-zinc-950 w-full">
      <header className="flex items-center justify-center w-full bg-zinc-100 dark:bg-black py-12">
        <h1 className="text-2xl uppercase font-semibold font-ibm-plex-sans">
          Pedido
        </h1>
      </header>
      <section className="p-4 md:p-12 lg:p-24 max-w-5xl w-full min-h-[calc(100vh-208px)] flex flex-col items-center justify-center">
        <div className="flex flex-col gap-4 items-center justify-center">
          <h2 className="text-2xl font-semibold font-ibm-plex-sans max-w-md text-center mb-6">
            Efetue o pagamento do boleto e aguarde até 3 dias úteis para o
            pagamento ser processado
          </h2>
          <small className="font-ibm-plex-sans text-base max-w-sm text-center">
            após o pagamento ser concluído, você receberá as instruções de login
            no seu e-mail
          </small>
          <b className="font-medium">
            Expira no dia{" "}
            <time dateTime={charge.dueDate}>{formattedExpiration}</time>
          </b>
          <section className="md:max-w-sm w-full">
            {charge.bankSlipUrl ? (
              <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-2 mt-5">
                <Link href={charge.bankSlipUrl}>
                  <Button leftIcon className="md:w-full lg:w-full">
                    <ArrowDownTrayIcon className="w-[1.10rem] mr-2" /> Baixar
                    boleto
                  </Button>
                </Link>
                <CopyToClipboardSection
                  className="md:w-full lg:w-full"
                  label="Copiar código"
                  code={boleto.identificationField}
                />
              </div>
            ) : null}
            <div className="w-full mt-2">
              <Link href={"/checkout/order/p/" + id} className="w-full">
                <Button className="lg:w-full" leftIcon>
                  <PixIcon className="h-6 w-6 mr-2" /> Pagar com pix
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
