import { ComponentProps } from "react";
import { tv } from "tailwind-variants";

const radioClassName = tv({
  base: "cursor-pointer min-w-[1.25rem] min-h-[1.25rem] bg-transparent border-2 border-zinc-500 rounded-full",
});

type RadioProps = ComponentProps<"label"> & {
  checked?: boolean;
};

export function Radio({ id, checked, className, ...props }: RadioProps) {
  return (
    <label htmlFor={id} className="relative" {...props}>
      <div className={radioClassName({ className })}></div>
      {checked ? (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black dark:bg-white rounded-full w-[62%] h-[62%]" />
      ) : null}
    </label>
  );
}
