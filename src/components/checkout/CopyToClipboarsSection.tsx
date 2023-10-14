"use client";

import { Button } from "@/components/common/Button";
import { InformationCircleIcon } from "@heroicons/react/20/solid";
import { ClipboardIcon } from "@heroicons/react/24/outline";
import { ComponentProps } from "react";
import { toast } from "react-toastify";

type CopyToClipboardSectionProps = {
  disabled?: boolean;
  code: string;
  label: string;
  helperText?: string;
  className?: ComponentProps<"button">["className"];
};

export function CopyToClipboardSection({
  disabled,
  code,
  label,
  helperText,
  className = "",
}: CopyToClipboardSectionProps) {
  function handleCopyToClipBoard() {
    navigator.clipboard.writeText(code);
    toast("✅ Código copiado! Cole no aplicativo do seu banco!");
  }

  return (
    <>
      <Button
        className={`md:w-fit flex items-center justify-center gap-2 ${className}`}
        onClick={handleCopyToClipBoard}
        disabled={disabled}
      >
        <ClipboardIcon className="w-[1.10rem]" />
        <span>{label}</span>
      </Button>
      {helperText ? (
        <small className="text-zinc-500 flex items-center justify-center gap-1 mt-4">
          <InformationCircleIcon className="w-4" />
          <i>{helperText}</i>
        </small>
      ) : null}
    </>
  );
}
