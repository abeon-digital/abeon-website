import { ComponentProps } from "react";
import { tv, VariantProps } from "tailwind-variants";

const buttonClassName = tv({
  base: "flex flex-row items-center justify-center h-16 rounded-lg text-base font-semibold uppercase w-[20rem] font-medium px-5 w-full lg:w-fit",
  variants: {
    disabled: {
      true: "opacity-50 cursor-not-allowed",
    },
    color: {
      inverted: "bg-white text-black  ",
      default: "bg-black text-white   ",
    },
    leftIcon: {
      false: "pl-4",
    },
  },
  defaultVariants: {
    leftIcon: true,
    disabled: false,
    color: "default",
  },
});

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonClassName> & {
    loading?: boolean;
  };

export function Button({
  className,
  children,
  disabled,
  loading,
  color,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      {...props}
      disabled={isDisabled}
      className={buttonClassName({ className, disabled: isDisabled, color })}
    >
      {loading ? <>Trabalhando nisso…</> : children}
    </button>
  );
}
