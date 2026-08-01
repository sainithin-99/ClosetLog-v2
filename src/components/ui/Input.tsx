import type { InputHTMLAttributes } from "react";
import clsx from "clsx";

export default function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={clsx(
        "w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none",
        "focus:border-black",
        className
      )}
      {...props}
    />
  );
}
