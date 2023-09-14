import { Icon } from "@/@types/Icon";
import {
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { ComponentProps } from "react";

type NavigationButtonDirection =
  | "navigate_next"
  | "navigate_end"
  | "navigate_previous"
  | "navigate_start";

type NavigationButtonProps = ComponentProps<"button"> & {
  direction: NavigationButtonDirection;
};

export function NavigationButton({
  direction,
  ...props
}: NavigationButtonProps) {
  const ICONS: Record<NavigationButtonDirection, Icon> = {
    navigate_next: ChevronRightIcon,
    navigate_end: ChevronDoubleRightIcon,
    navigate_previous: ChevronLeftIcon,
    navigate_start: ChevronDoubleLeftIcon,
  };

  const Icon = ICONS[direction];

  return (
    <button
      className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-900 disabled:hover:bg-transparent border border-zinc-200 dark:border-zinc-900 rounded-lg text-zinc-900 dark:text-zinc-50 disabled:text-zinc-400 dark:disabled:text-zinc-500"
      {...props}
    >
      <Icon className="min-w-[1.10rem]" />
    </button>
  );
}
