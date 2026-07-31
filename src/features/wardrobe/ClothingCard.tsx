import Card from "../../components/ui/Card";
import type { ClothingItem } from "./types";

interface Props {
  item: ClothingItem;
}

export default function ClothingCard({ item }: Props) {
  return (
    <Card>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold">{item.name}</h3>

        <p className="text-sm text-neutral-500">
          {item.brand}
        </p>

        <div className="mt-3 flex gap-2 text-sm">
          <span className="rounded-full bg-neutral-100 px-3 py-1">
            {item.category}
          </span>

          <span className="rounded-full bg-neutral-100 px-3 py-1">
            {item.color}
          </span>

          <span className="rounded-full bg-neutral-100 px-3 py-1">
            {item.size}
          </span>
        </div>
      </div>
    </Card>
  );
}