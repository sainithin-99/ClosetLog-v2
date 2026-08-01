import { useEffect, useState } from "react";
import { ArrowLeft, Heart, Pencil, Trash2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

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
    const data = await getClothingById(Number(id));
    if (!data) return;
    setItem(data);
  }

  async function favorite() {
    if (!item?.id) return;
    await toggleFavorite(item.id, !item.favorite);
    load();
  }

  async function remove() {
    if (!item?.id) return;

    if (!window.confirm(`Delete "${item.name}"?`)) return;

    await deleteClothing(item.id);
    navigate("/wardrobe");
  }

  if (!item) {
    return (
      <Page>
        <p>Loading...</p>
      </Page>
    );
  }

  return (
    <Page className="pb-32">
      <button
        onClick={() => navigate(-1)}
        className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow transition hover:scale-105 dark:bg-neutral-900"
      >
        <ArrowLeft size={22} />
      </button>

      <div className="relative overflow-hidden rounded-[32px] bg-neutral-100 shadow-lg">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="h-96 w-full object-cover"
          />
        ) : (
          <div className="flex h-96 items-center justify-center text-8xl">
            👕
          </div>
        )}

        <button
          onClick={favorite}
          className={`absolute right-5 top-5 flex h-14 w-14 items-center justify-center rounded-full backdrop-blur transition ${
            item.favorite
              ? "bg-red-500 text-white"
              : "bg-white/90 text-neutral-700"
          }`}
        >
          <Heart
            size={26}
            className={item.favorite ? "fill-current" : ""}
          />
        </button>
      </div>

      <div className="mt-8">
        <h1 className="text-4xl font-bold tracking-tight">
          {item.name}
        </h1>

        <p className="mt-2 text-lg text-neutral-500">
          {item.brand}
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow dark:bg-neutral-900">
        <InfoRow title="Category" value={item.category} />
        <Divider />
        <InfoRow title="Brand" value={item.brand} />
        <Divider />
        <InfoRow title="Color" value={item.color} />
        <Divider />
        <InfoRow title="Size" value={item.size} />
      </div>

      <div className="mt-8 space-y-3">
        <Button
          className="w-full"
          onClick={() => navigate(`/wardrobe/${item.id}/edit`)}
        >
          <Pencil size={18} className="mr-2 inline" />
          Edit Clothing
        </Button>

        <Button
          variant="secondary"
          className="w-full border border-red-300 text-red-500 hover:bg-red-50"
          onClick={remove}
        >
          <Trash2 size={18} className="mr-2 inline" />
          Delete Clothing
        </Button>
      </div>
    </Page>
  );
}

function InfoRow({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between px-6 py-5">
      <span className="text-neutral-500">{title}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-neutral-200 dark:bg-neutral-800" />;
}