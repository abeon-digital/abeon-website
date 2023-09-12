import { ComponentProps } from "react";
import { VariantProps, tv } from "tailwind-variants";

const tdClassName = tv({
  base: "py-2 px-3 border-b border-zinc-200 dark:border-zinc-900 text-sm text-left first:border-l last:border-r",
  variants: {
    rounded: {
      true: "first:rounded-bl-lg last:rounded-br-lg",
    },
  },
  defaultVariants: {
    rounded: false,
  },
});

type TableDataProps = ComponentProps<"td"> &
  VariantProps<typeof tdClassName> & {};

export function TableData({
  children,
  className,
  rounded,
  ...props
}: TableDataProps) {
  return (
    <td {...props} className={tdClassName({ className, rounded })}>
      {children}
    </td>
  );
}
