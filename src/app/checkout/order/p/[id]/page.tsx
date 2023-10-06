import { PaymentExpirationSection } from "@/components/checkout/PaymentExpirationSection";
import { Base64Image } from "@/components/common/Base64Image";
import { GetPixQrCodeDocument } from "@/gql/graphql";
import { getClient } from "@/lib/graphql/client";

interface PixOrderPageParams {
  params: {
    id: string;
  };
}

interface PixOrderPageProps extends PixOrderPageParams {}

export default async function PixOrderPage({
  params: { id },
}: PixOrderPageProps) {
  const {
    data: {
      getPixQrCode: { pix },
    },
  } = await getClient().query({
    query: GetPixQrCodeDocument,
    variables: {
      input: {
        chargeId: id,
      },
    },
  });

  return (
    <main className="flex min-h-screen items-center flex-col bg-white dark:bg-zinc-950 w-full">
      <header className="flex items-center justify-center w-full bg-zinc-100 dark:bg-black py-12">
        <h1 className="text-2xl uppercase font-semibold font-ibm-plex-sans">
          Pedido
        </h1>
      </header>
      <section className="max-w-5xl w-full p-4 md:p-12 lg:p-24">
        <div className="flex flex-col gap-4 items-center justify-center">
          <h2 className="text-2xl font-semibold font-ibm-plex-sans max-w-xs text-center mb-6">
            Escaneie o código QR para efetuar o pagamento
          </h2>
          <picture className="border-2 border-zinc-100 dark:border-zinc-950">
            <Base64Image
              height={500}
              width={500}
              base64={pix.encodedImage}
              alt="QR Code"
              className="lg:max-w-xs"
            />
          </picture>
          <PaymentExpirationSection
            code={pix.payload}
            targetDate={pix.expirationDate}
          />
        </div>
      </section>
    </main>
  );
}
