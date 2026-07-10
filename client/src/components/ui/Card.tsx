import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export function Card({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur-sm shadow-sm dark:border-slate-800 dark:bg-slate-900/80",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
