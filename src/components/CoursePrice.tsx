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

  const lastPrice =
    parseFloat(productInfo?.promoLastPrice.replace(/[^0-9,-]+/g, "")) ?? 0;
  const price = productInfo.value;
  const priceDifference = lastPrice - price;
  const percentDiscount = Math.round((priceDifference / lastPrice) * 100);

  return (
    <div className="h-12 bg-black rounded-full flex items-center text-base text-white px-4">
      <strong className="font-normal">
        {productInfo.promoLastPrice ? (
          <>
            de{" "}
            <span className="line-through text-red-400">
              <span className="text-zinc-300 font-medium">
                {productInfo.promoLastPrice}
              </span>
            </span>{" "}
          </>
        ) : null}
        por {!productInfo.promoLastPrice ? <> apenas </> : null}
        <span className="font-medium">
          {formatCurrencyBrazilianReal(productInfo.value)}
        </span>{" "}
        {productInfo.promoLastPrice ? (
          <span className="font-medium text-green-300">
            {percentDiscount}% OFF
          </span>
        ) : null}
      </strong>
    </div>
  );
}
