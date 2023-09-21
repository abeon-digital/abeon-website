import { CreditCardIcon } from "@heroicons/react/20/solid";
import { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";
import { tv } from "tailwind-variants";
import BoletoIcon from "../../../public/icons/boleto.svg";
import PixIcon from "../../../public/icons/pix.svg";
import { Radio } from "../form/Radio";

const labelClassName = tv({
  base: "flex flex-col md:flex-row items-center justify-between p-5 md:p-3 rounded-md border border-zinc-300 dark:border-zinc-700 cursor-pointer",
  variants: {
    checked: {
      true: "bg-zinc-200 dark:bg-zinc-900",
    },
  },
  defaultVariants: {
    checked: false,
  },
});

const PAYMENT_METHOD_NAME: Record<PaymentMethod, string> = {
  pix: "Pix",
  boleto: "Boleto",
  credit_card: "Cartão",
};

const ICONS = {
  pix: PixIcon,
  credit_card: CreditCardIcon,
  boleto: BoletoIcon,
};

export type PaymentMethod = "pix" | "credit_card" | "boleto";

type PaymentMethodCardProps = ComponentProps<"input"> & {
  method: PaymentMethod;
  name: string;
};

export function PaymentMethodCard({
  method,
  className,
  name,
  id,
  ...props
}: PaymentMethodCardProps) {
  const { register, watch } = useFormContext();

  const paymentMethodName = PAYMENT_METHOD_NAME[method];
  const checked = watch(name) === method;

  const Icon = ICONS[method];

  return (
    <label htmlFor={id} className={labelClassName({ checked })}>
      <div className="flex flex-col md:flex-row items-center gap-2">
        <Icon className="h-6 w-6" />
        <span>{paymentMethodName}</span>
      </div>
      <div className="hidden md:flex items-center justify-center">
        <Radio id={id} checked={checked} />
        <input
          type="radio"
          value={method}
          id={id}
          className="appearance-none"
          {...register(name)}
          {...props}
        />
      </div>
    </label>
  );
}
