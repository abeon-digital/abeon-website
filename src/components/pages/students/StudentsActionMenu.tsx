"use client";

import { Popover, Transition } from "@headlessui/react";
import {
  AcademicCapIcon,
  EllipsisVerticalIcon,
} from "@heroicons/react/20/solid";
import { Fragment } from "react";
import { CertificateStudentForm } from "./CertificateStudentForm";

const MENU_ITEMS = [
  {
    name: "Certificar",
    icon: AcademicCapIcon,
  },
];

export type MenuItem = (typeof MENU_ITEMS)[0];

type CustomersActionMenuProps = {
  customer: Customer;
  onCertificateSuccess?: VoidFunction;
};

export function StudentsActionMenu({
  customer,
  onCertificateSuccess,
}: CustomersActionMenuProps) {
  return (
    <div className="">
      <Popover className="relative">
        {({ close }) => (
          <>
            <Popover.Button className="hover:bg-zinc-200 dark:hover:bg-zinc-900 transition-all cursor-pointer rounded-full focus:ring-zinc-200 dark:focus:ring-zinc-900">
              <EllipsisVerticalIcon className="h-6 w-6 m-1" />
            </Popover.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <Popover.Panel className="absolute -left-1/2 z-10 w-screen max-w-[10rem] -translate-x-1/2 transform px-4 sm:px-0">
                <div className="overflow-hidden rounded-lg shadow-lg dark:ring-zinc-900 border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 ring-opacity-5">
                  <ul className="">
                    {MENU_ITEMS.map((item) => (
                      <li key={item.name}>
                        <CertificateStudentForm
                          customer={customer}
                          item={item}
                          onSuccess={() => {
                            onCertificateSuccess?.();
                            close();
                          }}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </Popover.Panel>
            </Transition>
          </>
        )}
      </Popover>
    </div>
  );
}
