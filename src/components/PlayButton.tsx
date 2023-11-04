import Image from "next/image";
import { ComponentProps } from "react";
import { tv } from "tailwind-variants";

const buttonClassName = tv({
  base: "py-4 px-5 bg-black text-white flex items-center justify-center rounded-2xl gap-4",
});

type PlayButtonProps = ComponentProps<"button"> & {
  label: string;
  content: string;
};

export function PlayButton({
  className,
  label,
  content,
  ...props
}: PlayButtonProps) {
  return (
    <button className={buttonClassName({ className })} {...props}>
      <div className="relative h-14 w-14">
        <Image
          src="/icons/play.svg"
          layout="fill"
          className="w-full h-full"
          alt="Play icon"
        />
      </div>
      <span className="flex flex-col items-start">
        <small className="font-medium text-sm">{label}</small>
        <span className="font-semibold text-2xl">{content}</span>
      </span>
    </button>
  );
}
