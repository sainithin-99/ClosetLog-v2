import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, Trash2 } from "lucide-react";

import Page from "../components/ui/Page";
import Button from "../components/ui/Button";

import {
  deleteClothing,
  getClothingById,
  toggleFavorite,
} from "../features/wardrobe/repository";

import type { ClothingItem } from "../features/wardrobe/types";

export default function ClothingDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [item, setItem] = useState<ClothingItem>();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    if (!id) return;

    const clothing = await getClothingById(Number(id));

    if (!clothing) return;

    setItem(clothing);
  }

  async function favorite() {
    if (!item?.id) return;

    await toggleFavorite(item.id, !item.favorite);

    load();
  }

  async function remove() {
    if (!item?.id) return;

    if (!confirm("Delete this item?")) return;

    await deleteClothing(item.id);

    navigate("/wardrobe");
  }

  if (!item) {
    return (
      <Page>
        Loading...
      </Page>
    );
  }

  return (
    <Page>
      <button
        onClick={() => navigate(-1)}
        className="mb-4"
      >
        <ArrowLeft />
      </button>

      <div className="overflow-hidden rounded-3xl bg-neutral-100">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="h-72 w-full object-cover"
          />
        ) : (
          <div className="flex h-72 items-center justify-center text-8xl">
            👕
          </div>
        )}
      </div>

      <div className="mt-6">
        <h1 className="text-3xl font-bold">
          {item.name}
        </h1>

        <p className="mt-1 text-neutral-500">
          {item.brand}
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <Info
          label="Category"
          value={item.category}
        />

        <Info
          label="Color"
          value={item.color}
        />

        <Info
          label="Size"
          value={item.size}
        />
      </div>

      <div className="mt-8 space-y-3">
        <Button
          className="w-full"
          onClick={favorite}
        >
          {item.favorite
            ? "♥ Remove Favorite"
            : "♡ Add Favorite"}
        </Button>

        <Button
            variant="secondary"
            className="w-full"
            onClick={() =>
            navigate(`/wardrobe/${item.id}/edit`)
        }
>
  Edit Item
</Button>

        <Button
          variant="danger"
          className="w-full"
          onClick={remove}
        >
          Delete Item
        </Button>
      </div>
    </Page>
  );
}

interface InfoProps {
  label: string;
  value: string;
}

function Info({
  label,
  value,
}: InfoProps) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-xs uppercase text-neutral-500">
        {label}
      </p>

      <p className="mt-1 font-semibold">
        {value}
      </p>
    </div>
  );
}