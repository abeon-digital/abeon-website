import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { StudentCourseCompletationDocument } from "@/gql/graphql";
import { formatDate } from "@/utils/formatDate";
import { useQuery } from "@apollo/experimental-nextjs-app-support/ssr";
import { Dialog, Transition } from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ComponentProps, Fragment, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { MenuItem } from "./CustomersActionMenu";

const certificateFormValidation = z.object({
  duration: z.string().min(1, "Informe a duração"),
  endDate: z.string().min(1, "Informe a data de finalização"),
  startDate: z.string().min(1, "Informe a data de início"),
});

type FormData = z.infer<typeof certificateFormValidation>;

type CertificateCustomerProps = ComponentProps<"div"> & {
  item: MenuItem;
  customer: Customer;
};

export function CertificateCustomer({
  item,
  customer,
  ...props
}: CertificateCustomerProps) {
  const { refetch: certificateStudent } = useQuery(
    StudentCourseCompletationDocument,
    { skip: true }
  );
  let [isOpen, setIsOpen] = useState(false);

  const subscribe = useForm<FormData>({
    resolver: zodResolver(certificateFormValidation),
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
  } = subscribe;

  async function handleFormSubmit(formData: FormData) {
    try {
      const startDate = formatDate(new Date(formData.startDate));
      const endDate = formatDate(new Date(formData.endDate));

      console.log("startDate: ", startDate);
      console.log("endDate: ", endDate);

      const { data } = await certificateStudent({
        input: {
          customerId: customer.id,
          durationHours: formData.duration,
          endDate,
          startDate,
        },
      });

      console.log(data);
    } catch (error) {
      console.error(error);
    }
  }

  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }

  return (
    <>
      <div {...props}>
        <button
          type="button"
          className="p-3 w-full font-medium flex items-center rounded-lg transition duration-150 ease-in-out"
          onClick={openModal}
        >
          <div className="flex h-6 w-6 items-center justify-center text-zinc-900 dark:text-zinc-200">
            <item.icon aria-hidden="true" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-200">
              {item.name}
            </p>
          </div>
        </button>
      </div>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-80" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-xl transform border border-zinc-100 dark:border-zinc-900 overflow-hidden rounded-2xl bg-white dark:bg-zinc-950 p-6 text-left align-middle transition-all">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-medium leading-6"
                  >
                    Certificar cliente
                  </Dialog.Title>
                  <form
                    className="mt-2 mb-8"
                    onSubmit={handleSubmit(handleFormSubmit)}
                  >
                    <FormProvider {...subscribe}>
                      <div className="mt-4 grid gap-2">
                        <Input
                          label="Duração"
                          placeholder="Ex: 30"
                          name="duration"
                          id="duration"
                          className="w-full"
                        />
                        <Input
                          label="Data de início"
                          name="startDate"
                          id="startDate"
                          type="datetime-local"
                          className="w-full"
                        />
                        <Input
                          label="Data de finalização"
                          name="endDate"
                          id="endDate"
                          type="datetime-local"
                          className="w-full"
                        />
                      </div>

                      <div className="mt-8 flex flex-row justify-end gap-2">
                        <Button
                          className="w-fit flex-grow"
                          onClick={closeModal}
                          loading={isSubmitting}
                          type="button"
                        >
                          Certificação padrão
                        </Button>
                        <Button
                          className="w-fit flex-grow"
                          type="submit"
                          loading={isSubmitting}
                        >
                          Certificar com dados do formulário
                        </Button>
                      </div>
                    </FormProvider>
                  </form>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
