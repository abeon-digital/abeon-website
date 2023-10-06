"use client";

import { Button } from "@/components/common/Button";
import { InformationCircleIcon } from "@heroicons/react/20/solid";
import { ClipboardIcon } from "@heroicons/react/24/outline";
import { toast } from "react-toastify";

type CopyToClipboardSectionProps = {
  disabled?: boolean;
  code: string;
};

export function CopyToClipboardSection({
  disabled,
  code,
}: CopyToClipboardSectionProps) {
  function handleCopyToClipBoard() {
    navigator.clipboard.writeText(code);
    toast("✅ Código copiado! Cole no aplicativo do seu banco!");
  }

  return (
    <>
      <Button
        leftIcon
        className="md:w-fit flex items-center justify-center gap-2"
        onClick={handleCopyToClipBoard}
        disabled={disabled}
      >
        <ClipboardIcon className="w-[1.10rem]" />
        <span>Pix copia e cola</span>
      </Button>
      <small className="text-zinc-500 flex items-center justify-center gap-1 mt-4">
        <InformationCircleIcon className="w-4" />
        <i>Copie o código do pix e cole no aplicativo do seu banco</i>
      </small>
    </>
  );
}
