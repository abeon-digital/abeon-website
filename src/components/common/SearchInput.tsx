import { Icon } from "@/@types/Icon";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { ErrorMessage } from "@hookform/error-message";
import { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";
import { tv, VariantProps } from "tailwind-variants";

const inputClassName = tv({
  base: "bg-inherit rounded-md w-full h-full focus:outline-none focus:ring-0 text-zinc-900  px-4 rounded-full",
});

type SearchInputProps = ComponentProps<"input"> &
  VariantProps<typeof inputClassName> & {
    startIcon?: Icon;
    name: string;
  };

export function SearchInput({
  id,
  startIcon,
  name,
  className,
  ...props
}: SearchInputProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <div className="relative border text-base border-zinc-200  rounded-full flex flex-row items-center justify-center h-12 w-[20rem]">
        <input
          id={id}
          {...register(name)}
          {...props}
          className={inputClassName({ className })}
        />
        <button
          type="submit"
          className="absolute right-0 h-12 w-16 grid place-items-center bg-zinc-200  rounded-r-full"
        >
          <MagnifyingGlassIcon className="h-5 w-5 text-zinc-900 " />
        </button>
      </div>
      <ErrorMessage
        errors={errors}
        name={name}
        render={({ message }) => (
          <p className="mt-1 text-left text-red-400">{message}</p>
        )}
      />
    </>
  );
}
