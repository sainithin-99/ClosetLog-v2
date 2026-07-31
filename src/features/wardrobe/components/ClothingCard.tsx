import { Heart, Image as ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Card from "../../../components/ui/Card";

import { toggleFavorite } from "../repository";
import type { ClothingItem } from "../types";

interface Props {
  item: ClothingItem;
}

export default function ClothingCard({ item }: Props) {
  const navigate = useNavigate();

  async function handleFavorite(
    e: React.MouseEvent<HTMLButtonElement>
  ) {
    e.stopPropagation();

    if (!item.id) return;

    await toggleFavorite(item.id, !item.favorite);
  }

  return (
    <Card
      onClick={() => navigate(`/wardrobe/${item.id}`)}
      className="
        group
        cursor-pointer
        overflow-hidden
        rounded-[32px]
        border-0
        bg-white
        p-0
        shadow-[0_10px_30px_rgba(0,0,0,0.08)]
        transition-all
        duration-300
        active:scale-[0.98]
      "
    >
      {/* Image */}

      <div className="relative h-52 overflow-hidden bg-neutral-100">

        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-neutral-400">

            <ImageIcon size={46} />

            <p className="text-sm font-medium">
              No Photo
            </p>

          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

        <button
          onClick={handleFavorite}
          className="
            absolute
            right-4
            top-4
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-white/90
            shadow-lg
            backdrop-blur-xl
            transition
            active:scale-90
          "
        >
          <Heart
            size={19}
            className={
              item.favorite
                ? "fill-red-500 text-red-500"
                : "text-neutral-500"
            }
          />
        </button>

      </div>

      {/* Content */}

      <div className="space-y-4 p-5">

        <div>

          <h3 className="text-xl font-bold tracking-tight text-neutral-900">
            {item.name}
          </h3>

          <p className="mt-1 text-sm text-neutral-500">
            {item.brand || "Unknown Brand"}
          </p>

        </div>

        <div className="flex flex-wrap gap-2">

          <Chip>{item.category}</Chip>

          <Chip>{item.color}</Chip>

          <Chip>{item.size}</Chip>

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
    <span
      className="
        rounded-full
        bg-neutral-100
        px-3
        py-1.5
        text-xs
        font-semibold
        text-neutral-700
      "
    >
      {children}
    </span>
  );
}