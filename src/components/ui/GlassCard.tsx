import clsx from "clsx";
import type { HTMLAttributes } from "react";

interface Props
  extends HTMLAttributes<HTMLDivElement> {}

export default function GlassCard({
  className,
  children,
  ...props
}: Props) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-white/30 bg-white/80 backdrop-blur-xl shadow-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}