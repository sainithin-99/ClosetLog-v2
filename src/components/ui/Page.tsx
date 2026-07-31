import clsx from "clsx";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Page({
  children,
  className,
}: Props) {
  return (
    <main
      className={clsx(
        "mx-auto min-h-screen max-w-md px-5 pt-0 pb-36",
        className
      )}
    >
      {children}
    </main>
  );
}