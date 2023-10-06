"use client";

import dayjs from "dayjs";
import { ComponentProps, useEffect, useState } from "react";

type CountdownTimerProps = {
  targetDate: string;
  onExpire?: () => void;
};

export function CountdownTimer({ targetDate, onExpire }: CountdownTimerProps) {
  const [isClient, setIsClient] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(
    dayjs(targetDate).diff(dayjs(), "second")
  );

  const hours = Math.floor(timeRemaining / 3600);
  const minutes = Math.floor((timeRemaining % 3600) / 60);
  const seconds = timeRemaining % 60;

  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = dayjs();
      const difference = dayjs(targetDate).diff(now, "second");
      setTimeRemaining(difference);

      if (difference <= 0) {
        clearInterval(intervalId);
        onExpire?.();
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [targetDate, onExpire]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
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
    <span {...props} className="font-ibm-plex-sans font-semibold text-lg">
      {children}
    </span>
  );
}
