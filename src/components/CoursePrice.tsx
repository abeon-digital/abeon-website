"use client";

import { GetProductInfoDocument } from "@/gql/graphql";
import { formatCurrencyBrazilianReal } from "@/utils/formatCurrencyBrazilianReal";
import { useSuspenseQuery } from "@apollo/experimental-nextjs-app-support/ssr";

export const revalidate = 5;

export function CoursePrice() {
  const {
    data: {
      getProductInfo: { productInfo },
    },
  } = useSuspenseQuery(GetProductInfoDocument);

  return (
    <div className="p-4 bg-white text-lg rounded-lg drop-shadow-md text-zinc-950 max-w-sm">
      <p>
        {productInfo.promoLastPrice ? (
          <>
            de{" "}
            <span className="line-through text-zinc-600 font-semibold">
              {productInfo.promoLastPrice}
            </span>{" "}
          </>
        ) : null}
        por{" "}
        <span className="text-orange-500 font-bold text-2xl">
          {formatCurrencyBrazilianReal(productInfo.value)}
        </span>{" "}
        no boleto ou PIX ou até{" "}
        <span className="text-orange-500 font-bold text-2xl underline">
          {productInfo.maxInstallmentCount}x
        </span>{" "}
        <span className="text-orange-500 font-bold">sem juros</span> no cartão
      </p>
    </div>
  );
}
