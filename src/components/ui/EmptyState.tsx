import type { ReactNode } from "react";
interface Props {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function EmptyState({
  icon,
  title,
  description,
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-5">{icon}</div>

      <h3 className="text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-2 max-w-xs text-neutral-500">
        {description}
      </p>
    </div>
  );
}