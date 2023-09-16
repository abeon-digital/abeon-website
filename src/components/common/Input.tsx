"use client";

import { Icon } from "@/@types/Icon";
import { ErrorMessage } from "@hookform/error-message";
import { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";
import { tv, VariantProps } from "tailwind-variants";

const inputClassName = tv({
  base: "rounded-md w-full h-full focus:outline-none focus:ring-0 pr-4 h-14",
  variants: {
    leftIcon: {
      false: "pl-4",
    },
    color: {
      inverted: "bg-white text-black dark:bg-black dark:text-white",
      default: "bg-inherit",
    },
  },
  defaultVariants: {
    leftIcon: true,
    color: "default",
  },
});

type InputProps = ComponentProps<"input"> &
  VariantProps<typeof inputClassName> & {
    startIcon?: Icon;
    name: string;
    label?: string;
    rootClassName?: ComponentProps<"input">["className"];
  };

export function Input({
  id,
  startIcon,
  name,
  className,
  rootClassName,
  color,
  label,
  style,
  ...props
}: InputProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const StartIcon = startIcon ?? null;
  const isDarkMode =
    window?.matchMedia &&
    window?.matchMedia("(prefers-color-scheme: dark)").matches;

  return (
    <div className={rootClassName}>
      {label ? (
        <label className="text-zinc-700 dark:text-zinc-300" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className="border border-zinc-300 dark:border-zinc-700 rounded-lg flex flex-row items-center">
        {StartIcon ? (
          <label
            className="h-full w-full max-w-[2.75rem] grid place-items-center"
            htmlFor={id}
          >
            <StartIcon className="h-6 w-6" />
          </label>
        ) : null}
        <input
          id={id}
          {...register(name)}
          {...props}
          className={inputClassName({
            className,
            leftIcon: !!startIcon,
            color,
          })}
          style={{
            colorScheme: isDarkMode ? "dark" : "light",
            ...style,
          }}
        />
      </div>
      <ErrorMessage
        errors={errors}
        name={name}
        render={({ message }) => (
          <p className="mt-1 text-left text-red-400">{message}</p>
        )}
      />
    </div>
  );
}
