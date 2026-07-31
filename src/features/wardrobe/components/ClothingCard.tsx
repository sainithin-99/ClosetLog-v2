import { Heart, Trash2 } from "lucide-react";

import Card from "../../../components/ui/Card";

import { deleteClothing } from "../repository";
import type { ClothingItem } from "../types";

interface Props {
  item: ClothingItem;
}

export default function ClothingCard({ item }: Props) {
  async function handleDelete() {
    if (!item.id) return;

    const confirmed = window.confirm(
      `Delete "${item.name}"?`
    );

    if (!confirmed) return;

    await deleteClothing(item.id);
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="flex">
        <div className="flex h-32 w-28 items-center justify-center bg-neutral-100">
          <span className="text-5xl">👕</span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold">
                {item.name}
              </h3>

              <div className="flex items-center gap-3">
                <button>
                  <Heart
                    size={18}
                    className={
                      item.favorite
                        ? "fill-red-500 text-red-500"
                        : "text-neutral-300"
                    }
                  />
                </button>

                <button onClick={handleDelete}>
                  <Trash2
                    size={18}
                    className="text-red-500 transition hover:scale-110"
                  />
                </button>
              </div>
            </div>

            <p className="mt-1 text-sm text-neutral-500">
              {item.brand}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Chip>{item.category}</Chip>
            <Chip>{item.color}</Chip>
            <Chip>{item.size}</Chip>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Chip({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium">
      {children}
    </span>
  );
}