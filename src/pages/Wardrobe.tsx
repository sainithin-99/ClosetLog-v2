import Page from "../components/ui/Page";
import SectionTitle from "../components/ui/SectionTitle";
import EmptyState from "../components/ui/EmptyState";

import { Shirt } from "lucide-react";

import { useWardrobe } from "../features/wardrobe/hooks";
import ClothingCard from "../features/wardrobe/ClothingCard";

export default function Wardrobe() {
  const { items } = useWardrobe();

  return (
    <Page>
      <SectionTitle
        title="Wardrobe"
        subtitle={`${items.length} items`}
      />

      {items.length === 0 ? (
        <EmptyState
          icon={<Shirt size={48} />}
          title="No Clothes Yet"
          description="Add your first clothing item."
        />
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <ClothingCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      )}
    </Page>
  );
}