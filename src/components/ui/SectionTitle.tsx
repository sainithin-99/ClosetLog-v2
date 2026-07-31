interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="mb-6">
      <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-2 text-base text-neutral-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}