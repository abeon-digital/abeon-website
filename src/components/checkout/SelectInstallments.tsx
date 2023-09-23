import { formatCurrencyBrazilianReal } from "@/utils/formatCurrencyBrazilianReal";
import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { ComponentProps, Fragment, useState } from "react";
import { tv } from "tailwind-variants";

const selectClassName = tv({
  base: "",
});

type SelectInstallmentsProps = ComponentProps<"div"> & {
  installments: number;
  amount: number;
  label?: string;
  rootClassName?: ComponentProps<"div">["className"];
  onChangeSelect?: (option: number) => void;
};

export function SelectInstallments({
  amount,
  installments,
  label,
  rootClassName,
  onChangeSelect,
  ...props
}: SelectInstallmentsProps) {
  const options = Array.from({ length: installments }).map(
    (_, index) => index + 1
  );

  const [selected, setSelected] = useState<number>(options[0]);

  function handleSelectOption(option: number) {
    setSelected(option);
    onChangeSelect?.(option);
  }

  return (
    <div className={selectClassName({ className: rootClassName })} {...props}>
      <Listbox value={selected} onChange={handleSelectOption}>
        <div className="relative">
          <div className="flex flex-col">
            {label ? (
              <label
                className="text-zinc-700 dark:text-zinc-300 mb-2"
                htmlFor=""
              >
                Parcelas
              </label>
            ) : null}
            <Listbox.Button className="relative w-full focus:outline-none focus:ring-0 h-14 border border-zinc-300 dark:border-zinc-700 rounded-lg flex flex-row items-center px-4">
              <div className="flex flex-1 max-w-[92%] md:max-w-[94%] flex-row justify-between items-center">
                <div>
                  <span className="block truncate">
                    {selected}x de{" "}
                    {formatCurrencyBrazilianReal(amount / selected)}
                  </span>
                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                    <ChevronUpDownIcon
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <span>
                  {formatCurrencyBrazilianReal(selected * (amount / selected))}
                </span>
              </div>
            </Listbox.Button>
          </div>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md py-1 border bg-white border-zinc-300 dark:bg-zinc-950 dark:border-zinc-700 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
              {options.map((option, optionIndex) => (
                <Listbox.Option
                  key={optionIndex}
                  className="relative cursor-default select-none py-2 pl-10 pr-4"
                  value={option}
                >
                  {({ selected: isSelected }) => (
                    <div className="flex flex-row items-center justify-between">
                      <div>
                        <span
                          className={`block truncate ${
                            isSelected ? "font-medium" : "font-normal"
                          }`}
                        >
                          {option}x de{" "}
                          {formatCurrencyBrazilianReal(amount / option)}
                        </span>
                        {isSelected ? (
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <CheckIcon
                              className="h-5 w-5 text-black dark:text-white"
                              aria-hidden="true"
                            />
                          </span>
                        ) : null}
                      </div>
                      <span>
                        {formatCurrencyBrazilianReal(
                          option * (amount / option)
                        )}
                      </span>
                    </div>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
}
