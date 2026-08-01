import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  title: string;
  subtitle?: string;
}

export default function PageHeader({
  title,
  subtitle,
}: Props) {
  const navigate = useNavigate();

  return (
    <div className="mb-6 flex items-center gap-4">
      <button
        onClick={() => navigate(-1)}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200"
      >
        <ArrowLeft size={20} />
      </button>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-1 text-sm text-neutral-500">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}