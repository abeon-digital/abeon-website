"use client";

import { GetUniqueChargeDocument } from "@/gql/graphql";
import { useSuspenseQuery } from "@apollo/client";
import dayjs from "dayjs";
import { useParams, useRouter } from "next/navigation";
import { ComponentProps, useCallback, useEffect, useState } from "react";

type CountdownTimerProps = {
  targetDate: string;
  onExpire?: () => void;
};

export function CountdownTimer({ targetDate, onExpire }: CountdownTimerProps) {
  const { id } = useParams();
  const router = useRouter();

  const [isClient, setIsClient] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(
    dayjs(targetDate).diff(dayjs(), "second")
  );

  const chargeId = typeof id === "string" ? id : "";

  const { refetch: getUniqueCharge } = useSuspenseQuery(
    GetUniqueChargeDocument,
    {
      variables: {
        input: {
          chargeId,
        },
      },
    }
  );

  const hours = Math.floor(timeRemaining / 3600);
  const minutes = Math.floor((timeRemaining % 3600) / 60);
  const seconds = timeRemaining % 60;

  const handleRedirectOnPaymentSuccess = useCallback(async () => {
    const { data } = await getUniqueCharge({
      input: {
        chargeId,
      },
    });

    const { status } = data.getUniqueCharge.charge;

    const successStatuses = ["CONFIRMED", "RECEIVED_IN_CASH", "RECEIVED"];

    if (successStatuses.includes(status)) {
      router.push("/checkout/order/success");
    }
  }, [chargeId, getUniqueCharge, router]);

  useEffect(() => {
    const countdownIntervalId = setInterval(() => {
      const now = dayjs();
      const difference = dayjs(targetDate).diff(now, "second");
      setTimeRemaining(difference);

      if (difference <= 0) {
        clearInterval(countdownIntervalId);
        onExpire?.();
      }
    }, 1000); // every second

    return () => clearInterval(countdownIntervalId);
  }, [targetDate, onExpire]);

  useEffect(() => {
    const checkPaymentIntervalId = setInterval(() => {
      const now = dayjs();
      const difference = dayjs(targetDate).diff(now, "second");

      if (difference <= 0) {
        clearInterval(checkPaymentIntervalId);
      }

      handleRedirectOnPaymentSuccess();
    }, 1000 * 10); // every 10 seconds

    return () => clearInterval(checkPaymentIntervalId);
  }, [handleRedirectOnPaymentSuccess, targetDate]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || timeRemaining <= 0) {
    return null;
  }

  return (
    <time dateTime={targetDate}>
      <TimeContainer>{String(hours).padStart(2, "0")}:</TimeContainer>
      <TimeContainer>{String(minutes).padStart(2, "0")}:</TimeContainer>
      <TimeContainer>{String(seconds).padStart(2, "0")}</TimeContainer>
    </time>
  );
}

type TimeContainerProps = ComponentProps<"span"> & {};

function TimeContainer({ children, ...props }: TimeContainerProps) {
  return (
    <span {...props} className="font-odudo-mono font-semibold text-lg">
      {children}
    </span>
  );
}
