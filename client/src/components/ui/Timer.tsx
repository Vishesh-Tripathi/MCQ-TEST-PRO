import { useEffect, useRef, useState } from "react";
import { FiClock } from "react-icons/fi";
import { cn } from "../../utils/cn";

interface TimerProps {
  totalSeconds: number;
  onExpire: () => void;
  className?: string;
}

export function Timer({ totalSeconds, onExpire, className }: TimerProps) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (remaining <= 0) {
      onExpireRef.current();
      return;
    }
    const id = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(id);
  }, [remaining]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const low = remaining <= 60;

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-sm font-semibold",
        low
          ? "bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-300"
          : "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
        className
      )}
    >
      <FiClock />
      {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
    </div>
  );
}
