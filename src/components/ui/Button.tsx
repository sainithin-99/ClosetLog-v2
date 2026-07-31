import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

interface Props
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export default function Button({
  variant = "primary",
  className,
  ...props
}: Props) {
  return (
    <button
      className={clsx(
        "rounded-2xl px-5 py-3 font-semibold transition-all duration-200 active:scale-95",

        variant === "primary" &&
          "bg-black text-white hover:bg-neutral-800",

        variant === "secondary" &&
          "bg-neutral-200 text-black",

        className
      )}
      {...props}
    />
  );
}