import clsx from "clsx";
import type { HTMLAttributes } from "react";

interface Props
  extends HTMLAttributes<HTMLDivElement> {}

export default function Card({
  className,
  children,
  ...props
}: Props) {
  return (
    <div
      className={clsx(
        "rounded-[28px] border border-neutral-200 bg-white shadow-sm transition-all duration-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}