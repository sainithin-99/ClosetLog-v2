import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";

import Page from "../components/ui/Page";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";

import { useWardrobe } from "../features/wardrobe/hooks";
import { addOutfit } from "../features/outfits/repository";

export default function CreateOutfit() {
  const navigate = useNavigate();

  const { items } = useWardrobe();

  const [name, setName] = useState("");

  const [selected, setSelected] = useState<number[]>([]);

  function toggle(id: number) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  }

  async function save() {
    if (!name.trim()) return;

    await addOutfit({
      name,
      clothingIds: selected,
      favorite: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    navigate("/outfits");
  }

  return (
    <Page>
      <div className="space-y-6">

        <h1 className="text-3xl font-bold">
          Create Outfit
        </h1>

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
                onClick={() =>
                  toggle(item.id!)
                }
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
          Save Outfit
        </Button>

      </div>
    </Page>
  );
}