import { Heart, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Card from "../../../components/ui/Card";

import {
  deleteClothing,
  toggleFavorite,
} from "../repository";

import type { ClothingItem } from "../types";

interface Props {
  item: ClothingItem;
}

export default function ClothingCard({ item }: Props) {
  const navigate = useNavigate();

  async function handleFavorite() {
    if (!item.id) return;

    await toggleFavorite(item.id, !item.favorite);
  }

  async function handleDelete() {
    if (!item.id) return;

    const ok = window.confirm(
      `Delete "${item.name}"?`
    );

    if (!ok) return;

    await deleteClothing(item.id);
  }

  return (
    <Card
      onClick={() => navigate(`/wardrobe/${item.id}`)}
      className="group cursor-pointer overflow-hidden rounded-3xl border-0 bg-white p-0 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-52 overflow-hidden bg-neutral-100">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-7xl">
            👕
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleFavorite();
          }}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 backdrop-blur"
        >
          <Heart
            size={18}
            className={
              item.favorite
                ? "fill-red-500 text-red-500"
                : "text-neutral-500"
            }
          />
        </button>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-bold">
            {item.name}
          </h3>

          <p className="text-sm text-neutral-500">
            {item.brand}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Chip>{item.category}</Chip>
          <Chip>{item.color}</Chip>
          <Chip>{item.size}</Chip>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
          className="flex items-center gap-2 text-sm text-red-500 transition hover:text-red-600"
        >
          <Trash2 size={16} />
          Delete
        </button>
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
    <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-700">
      {children}
    </span>
  );
}