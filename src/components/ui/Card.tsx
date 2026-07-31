import clsx from "clsx";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: Props) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm transition-all",
        className
      )}
    >
      {children}
    </div>
  );
}