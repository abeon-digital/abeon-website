"use client";

import { Button } from "@/components/common/Button";

export function FooterCTA() {
  return (
    <>
      <p className="text-2xl text-white mt-28 max-w-md">
        O curso da ABEON é o primeiro passo para a recuperação da sua CNH!
      </p>
      <Button
        className="mt-7"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        Recuperar minha CNH
      </Button>
    </>
  );
}
