import clsx from "clsx";
import type { SelectHTMLAttributes } from "react";

export default function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={clsx(
        "w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none",
        "focus:border-black",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}