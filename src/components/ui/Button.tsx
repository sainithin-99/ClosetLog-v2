import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "rounded-2xl font-medium transition-all active:scale-95",

        {
          "bg-black text-white hover:bg-neutral-800": variant === "primary",

          "bg-neutral-200 text-black hover:bg-neutral-300":
            variant === "secondary",

          "bg-transparent hover:bg-neutral-100": variant === "ghost",

          "bg-red-500 text-white hover:bg-red-600": variant === "danger",

          "px-3 py-2 text-sm": size === "sm",

          "px-5 py-3": size === "md",

          "px-6 py-4 text-lg": size === "lg",
        },

        className
      )}
      {...props}
    />
  );
}