import clsx from "clsx";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  variant?: "default" | "dark";
}

export default function Badge({
  children,
  variant = "default",
}: Props) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",

        variant === "default" &&
          "bg-neutral-100 text-neutral-700",

        variant === "dark" &&
          "bg-black text-white"
      )}
    >
      {children}
    </span>
  );
}