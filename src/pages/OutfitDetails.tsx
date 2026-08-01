import { Pencil, Trash2 } from "lucide-react";
import { useLiveQuery } from "dexie-react-hooks";
import { useNavigate, useParams } from "react-router-dom";

import Page from "../components/ui/Page";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { db } from "../database/db";
import { deleteOutfit } from "../features/outfits/repository";
import PageHeader from "../components/ui/PageHeader";

export default function OutfitDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const outfit = useLiveQuery(
    () => db.outfits.get(Number(id)),
    [id]
  );

  const clothes = useLiveQuery(async () => {
    if (!outfit) return [];

    return db.wardrobe
      .where("id")
      .anyOf(outfit.clothingIds)
      .toArray();
  }, [outfit]);

  if (!outfit) {
    return (
      <Page>
        <p>Loading...</p>
      </Page>
    );
  }

  async function handleDelete() {
    if (!outfit) return;
    if (!window.confirm(`Delete "${outfit.name}"?`))
      return;

    await deleteOutfit(outfit.id!);

    navigate("/outfits");
  }

  return (
    <Page>
      <div className="space-y-6">

        <div>

          <PageHeader
            title={outfit.name}
            subtitle={`${clothes?.length ?? 0} clothing item${
            (clothes?.length ?? 0) !== 1 ? "s" : ""
                }`}
            />

          <p className="mt-2 text-neutral-500">
            {clothes?.length ?? 0} clothing item
            {(clothes?.length ?? 0) !== 1 && "s"}
          </p>

        </div>

        <div className="grid grid-cols-2 gap-3">

          {clothes?.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden p-0"
            >
              <div className="h-40 bg-neutral-100">

                {item.image ? (
                  <img
                    src={item.image}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-5xl">
                    👕
                  </div>
                )}

              </div>

              <div className="p-4">

                <h3 className="font-semibold">
                  {item.name}
                </h3>

                <p className="text-sm text-neutral-500">
                  {item.brand}
                </p>

              </div>

            </Card>
          ))}

        </div>

        <div className="flex gap-3">

          <Button
            className="flex-1 rounded-2xl bg-black py-3 text-white"
            onClick={() => navigate(`/outfits/${outfit.id}/edit`)}
          >
            <Pencil
              size={18}
              className="mr-2 inline"
            />
            Edit
          </Button>

          <Button
            variant="secondary"
            className="flex-1"
            onClick={handleDelete}
          >
            <Trash2
              size={18}
              className="mr-2 inline"
            />
            Delete
          </Button>

        </div>

      </div>
    </Page>
  );
}