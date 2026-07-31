import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";

interface Props
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export default function Button({
  variant = "primary",
  className,
  children,
  ...props
}: Props) {
  return (
    <motion.button
      whileTap={{
        scale: 0.96,
      }}
      whileHover={{
        scale: 1.02,
      }}
      className={clsx(
        "rounded-2xl px-5 py-3 font-semibold transition-all",

        variant === "primary" &&
          "bg-black text-white",

        variant === "secondary" &&
          "bg-neutral-200 text-black",

        variant === "danger" &&
          "bg-red-500 text-white",

        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}