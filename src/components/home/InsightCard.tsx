import Card from "../ui/Card";

interface Props {
  title: string;
  value: string;
}

export default function InsightCard({
  title,
  value,
}: Props) {
  return (
    <Card className="rounded-3xl">
      <p className="text-sm text-neutral-500">
        {title}
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        {value}
      </h2>
    </Card>
  );
}