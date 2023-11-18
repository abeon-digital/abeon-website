"use client";

import Image from "next/image";
import { ComponentProps, useRef } from "react";
import { tv } from "tailwind-variants";

export type CarouselItem = {
  icon: string;
  title: string;
  content: string;
};

type CarouselProps = {
  title: string;
  items: CarouselItem[];
};

export function Carousel({ title, items }: CarouselProps) {
  const carouselItemsRef = useRef<HTMLUListElement | null>(null);

  function handleMoveCarousel(direction: "right" | "left") {
    carouselItemsRef.current?.scrollBy(direction === "right" ? 300 : -300, 0);
  }

  return (
    <div className="min-h-[400px] w-full flex flex-col items-center">
      <div className="w-full px-4 lg:px-16">
        <h3 className="font-semibold text-4xl lg:text-5xl">{title}</h3>
      </div>
      <ul
        ref={carouselItemsRef}
        className="w-screen mt-14 grid grid-flow-col overflow-x-auto gap-4 lg:gap-6 scroll-smooth no-scrollbar px-4 lg:px-16"
        style={{
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <li className="min-w-[4px] lg:min-w-[42px] w-[4px] lg:w-[42px] snap-start h-full" />
        {items.map((item, key) => (
          <li key={key} className="snap-start pointer-events-none h-full">
            <CarouselItem {...item} />
          </li>
        ))}
      </ul>
      <div className="w-full flex items-center justify-end gap-4 lg:gap-2 mt-7 px-4 lg:px-16">
        <NavigationButton
          direction="left"
          onClick={() => handleMoveCarousel("left")}
        />
        <NavigationButton
          direction="right"
          onClick={() => handleMoveCarousel("right")}
        />
      </div>
    </div>
  );
}

const carouselItemClassName = tv({
  base: "rounded-[2rem] flex-grow h-full min-w-[90vw] lg:min-w-[507px] bg-black text-white gap-4 flex flex-col py-14 px-10 snap-start pointer-events-none",
});

type CarouselItemProps = ComponentProps<"div"> & {
  title: string;
  content: string;
  icon: string;
  hidden?: boolean;
};

function CarouselItem({
  title,
  content,
  icon,
  className,
  ...props
}: CarouselItemProps) {
  return (
    <div {...props} className={carouselItemClassName({ className })}>
      <Image height={48} width={48} alt="icon" src={`/icons/${icon}`} />
      <strong className="font-medium text-2xl">{title}</strong>
      <p className="text-xl text-white/70">{content}</p>
    </div>
  );
}

type NavigationButtonProps = ComponentProps<"button"> & {
  direction: "right" | "left";
};

function NavigationButton({ direction, ...props }: NavigationButtonProps) {
  return (
    <button className="rounded-full p-2 bg-black" {...props}>
      <Image
        src="/icons/arrow.svg"
        alt="icon"
        height={32}
        width={32}
        className={direction === "left" ? "rotate-180" : "rotate-0"}
      />
    </button>
  );
}
