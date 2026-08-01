import { Plus, Sparkles, Image as ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Page from "../components/ui/Page";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";

import { useOutfits } from "../features/outfits/hooks";
import { useWardrobe } from "../features/wardrobe/hooks";

export default function Outfits() {
  const navigate = useNavigate();

  const { outfits } = useOutfits();
  const { items } = useWardrobe();

  return (
    <Page>
      <div className="space-y-8">
        {/* Header */}

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Outfits
            </h1>

            <p className="mt-2 text-neutral-500">
              Save your favorite clothing combinations.
            </p>
          </div>

          <Button
            onClick={() => navigate("/outfits/new")}
            className="rounded-full"
          >
            <Plus size={18} />
          </Button>
        </div>

        {outfits.length === 0 ? (
          <EmptyState
            icon={<Sparkles size={50} />}
            title="No Outfits Yet"
            description="Create your first outfit and reuse it anytime."
          />
        ) : (
          <div className="space-y-5">
            {outfits.map((outfit) => {
              const previewItems = outfit.clothingIds
                .map((id) =>
                  items.find((item) => item.id === id)
                )
                .filter(Boolean)
                .slice(0, 4);

              return (
                <Card
                  key={outfit.id}
                  onClick={() => navigate(`/outfits/${outfit.id}`)}
                  className="cursor-pointer overflow-hidden p-0 transition hover:shadow-xl"
                >
                  {/* Preview */}

                  <div className="grid grid-cols-2 gap-1 bg-neutral-100 p-1">
                    {Array.from({ length: 4 }).map((_, index) => {
                      const clothing = previewItems[index];

                      return (
                        <div
                          key={index}
                          className="aspect-square overflow-hidden rounded-xl bg-neutral-200"
                        >
                          {clothing?.image ? (
                            <img
                              src={clothing.image}
                              alt={clothing.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-neutral-400">
                              <ImageIcon size={32} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Info */}

                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold">
                          {outfit.name}
                        </h2>

                        <p className="mt-1 text-sm text-neutral-500">
                          {outfit.clothingIds.length} clothing item
                          {outfit.clothingIds.length !== 1 &&
                            "s"}
                        </p>
                      </div>

                      {outfit.favorite && (
                        <div className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
                          Favorite
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Page>
  );
}