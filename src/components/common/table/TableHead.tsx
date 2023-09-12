import { ComponentProps } from "react";
import { VariantProps, tv } from "tailwind-variants";

const thClassName = tv({
  base: "py-3 px-3 font-normal text-zinc-400 border-t border-b border-zinc-200 dark:border-zinc-900 text-sm text-left first:rounded-tl-lg first:border-l last:border-r last:rounded-tr-lg",
});

type TableHeadProps = ComponentProps<"th"> &
  VariantProps<typeof thClassName> & {};

export function TableHead({ children, className, ...props }: TableHeadProps) {
  return (
    <th {...props} className={thClassName({ className })}>
      {children}
    </th>
  );
}
