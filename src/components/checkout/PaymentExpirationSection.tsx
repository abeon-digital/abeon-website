"use client";

import { useState } from "react";
import { CountdownTimer } from "../CountdownTimer";
import { CopyToClipboardSection } from "./CopyToClipboarsSection";

type PaymentExpirationSectionProps = {
  targetDate: string;
  code: string;
};

export function PaymentExpirationSection({
  targetDate,
  code,
}: PaymentExpirationSectionProps) {
  const [isExpired, setIsExpired] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="mb-6">
        {isExpired ? (
          <span>⚠️ Tempo para pagamento expirado</span>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <small className="font-ibm-plex-sans text-base">Expira em </small>
            <CountdownTimer
              onExpire={() => setIsExpired(true)}
              targetDate={targetDate}
            />
          </div>
        )}
      </div>
      <CopyToClipboardSection
        label="Pix copia e cola"
        helperText="Copie o código do pix e cole no aplicativo do seu banco"
        code={code}
        disabled={isExpired}
      />
    </div>
  );
}
