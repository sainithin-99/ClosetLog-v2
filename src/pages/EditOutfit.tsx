import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useLiveQuery } from "dexie-react-hooks";

import Page from "../components/ui/Page";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";

import { db } from "../database/db";
import { useWardrobe } from "../features/wardrobe/hooks";
import { updateOutfit } from "../features/outfits/repository";
import PageHeader from "../components/ui/PageHeader";

export default function EditOutfit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { items } = useWardrobe();

  const outfit = useLiveQuery(
    () => db.outfits.get(Number(id)),
    [id]
  );

  const [name, setName] = useState("");
  const [selected, setSelected] = useState<number[]>([]);

  useEffect(() => {
    if (!outfit) return;

    setName(outfit.name);
    setSelected(outfit.clothingIds);
  }, [outfit]);

  function toggle(id: number) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  }

  async function save() {
    if (!outfit) return;

    await updateOutfit(outfit.id!, {
      name,
      clothingIds: selected,
    });

    navigate(`/outfits/${outfit.id}`);
  }

  if (!outfit) {
    return (
      <Page>
        <p>Loading...</p>
      </Page>
    );
  }

  return (
    <Page>
      <div className="space-y-6">

        <PageHeader
            title="Edit Outfit"
            subtitle="Update your outfit"
        />

        <Input
          placeholder="Outfit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-4">

          {items.map((item) => {

            const active =
              item.id &&
              selected.includes(item.id);

            return (
              <Card
                key={item.id}
                onClick={() => toggle(item.id!)}
                className={`cursor-pointer overflow-hidden p-0 transition ${
                  active
                    ? "ring-2 ring-blue-500"
                    : ""
                }`}
              >

                <div className="relative h-40 bg-neutral-100">

                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl">
                      👕
                    </div>
                  )}

                  {active && (
                    <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                      <Check size={18} />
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
            );
          })}

        </div>

        <Button
          className="w-full"
          onClick={save}
        >
          Save Changes
        </Button>

      </div>
    </Page>
  );
}