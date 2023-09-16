import { ComponentProps } from "react";
import { tv, VariantProps } from "tailwind-variants";

const buttonClassName = tv({
  base: "rounded-lg flex flex-row items-center justify-center h-14 w-[20rem] font-medium px-5 w-full lg:w-fit",
  variants: {
    disabled: {
      true: "opacity-50 cursor-not-allowed",
    },
    color: {
      inverted: "bg-white text-black dark:bg-black dark:text-white",
      default: "bg-black text-white dark:bg-white dark:text-black ",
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
