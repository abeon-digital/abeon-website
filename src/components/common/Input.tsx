"use client";

import { Icon } from "@/@types/Icon";
import { ErrorMessage } from "@hookform/error-message";
import { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";
import InputMask, { Props } from "react-input-mask";
import { tv, VariantProps } from "tailwind-variants";

const inputClassName = tv({
  base: "w-full h-full focus:outline-none focus:ring-0 pr-4 h-16",
  variants: {
    leftIcon: {
      false: "pl-4",
    },
    color: {
      inverted: "bg-white text-black  ",
      default: "bg-inherit",
    },
  },
  defaultVariants: {
    leftIcon: true,
    color: "default",
  },
});

const inputWrapperClasName = tv({
  base: "border border-zinc-300 rounded-lg flex flex-row items-center",
});

const containerClassName = tv({
  base: "flex flex-col",
});

type InputProps = Omit<Props, "mask"> &
  VariantProps<typeof inputClassName> & {
    startIcon?: Icon;
    name: string;
    label?: string;
    rootClassName?: ComponentProps<"input">["className"];
    wrapperClassName?: ComponentProps<"input">["className"];
    mask?: string;
  };

export function Input({
  id,
  startIcon,
  name,
  className,
  rootClassName,
  wrapperClassName,
  color,
  label,
  style,
  mask,
  maskChar,
  ...props
}: InputProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const StartIcon = startIcon ?? null;
  const isDarkMode =
    typeof window === "undefined"
      ? false
      : window?.matchMedia &&
        window?.matchMedia("(prefers-color-scheme: dark)").matches;

  return (
    <div className={containerClassName({ className: rootClassName })}>
      {label ? (
        <label className="text-zinc-700  mb-2" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className={inputWrapperClasName({ className: wrapperClassName })}>
        {StartIcon ? (
          <label
            className="h-full w-full max-w-[2.75rem] grid place-items-center"
            htmlFor={id}
          >
            <StartIcon className="h-6 w-6" />
          </label>
        ) : null}
        {mask ? (
          <InputMask
            id={id}
            mask={mask}
            maskChar={maskChar ?? ""}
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
        ) : (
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
        )}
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
