import { CreditCardIcon } from "@heroicons/react/20/solid";
import { ComponentProps } from "react";
import { tv } from "tailwind-variants";

const cardClassName = tv({
  base: "p-5 md:p-3 rounded-md border border-zinc-300 dark:border-zinc-700",
});

const PAYMENT_METHOD_NAME: Record<PaymentMethod, string> = {
  pix: "Pix",
  boleto: "Boleto",
  credit_card: "Cartão",
};

type PaymentMethod = "pix" | "credit_card" | "boleto";

type PaymentMethodCardProps = ComponentProps<"button"> & {
  method: PaymentMethod;
};

export function PaymentMethodCard({
  method,
  className,
  ...props
}: PaymentMethodCardProps) {
  return (
    <button type="button" className={cardClassName({ className })} {...props}>
      <div className="flex flex-col md:flex-row items-center gap-2">
        <CreditCardIcon className="h-4 w-4" />
        <span>{PAYMENT_METHOD_NAME[method]}</span>
      </div>
    </button>
  );
}
