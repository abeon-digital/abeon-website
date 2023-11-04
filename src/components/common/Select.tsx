"use client";

import { Icon } from "@/@types/Icon";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { ErrorMessage } from "@hookform/error-message";
import { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";
import { tv, VariantProps } from "tailwind-variants";

const selectClassName = tv({
  base: "w-full h-full focus:outline-none focus:ring-0 pr-8 h-16 appearance-none",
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

const containerClassName = tv({
  base: "flex flex-col",
});

type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectProps = ComponentProps<"select"> &
  VariantProps<typeof selectClassName> & {
    startIcon?: Icon;
    options: SelectOption[];
    name: string;
    label?: string;
    rootClassName?: ComponentProps<"select">["className"];
  };

export function Select({
  id,
  startIcon,
  name,
  className,
  rootClassName,
  color,
  label,
  options,
  style,
  ...props
}: SelectProps) {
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
        <label className="text-zinc-700 mb-2" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className="border relative border-zinc-300 rounded-lg flex flex-row items-center w-full">
        {StartIcon ? (
          <label
            className="h-full w-full max-w-[2.75rem] grid place-items-center"
            htmlFor={id}
          >
            <StartIcon className="h-6 w-6" />
          </label>
        ) : null}

        <select
          id={id}
          {...register(name)}
          {...props}
          className={selectClassName({
            className,
            leftIcon: !!startIcon,
            color,
          })}
          style={{
            colorScheme: isDarkMode ? "dark" : "light",
            ...style,
          }}
        >
          {options.map((option) => (
            <option
              disabled={option?.disabled}
              key={option.value}
              value={option.value}
            >
              <span className="py-4">{option.label}</span>
            </option>
          ))}
        </select>
        <label htmlFor={id} className="absolute right-1 pointer-events-none">
          <ChevronDownIcon className="h-6 w-6" />
        </label>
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
