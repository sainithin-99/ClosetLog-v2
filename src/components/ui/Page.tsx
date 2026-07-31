import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function Page({ children }: Props) {
  return (
    <div className="space-y-6 pb-24">
      {children}
    </div>
  );
}