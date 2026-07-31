import { useMemo, useState } from "react";
import { Shirt } from "lucide-react";

import Page from "../components/ui/Page";
import SectionTitle from "../components/ui/SectionTitle";
import EmptyState from "../components/ui/EmptyState";
import FloatingActionButton from "../components/ui/FloatingActionButton";
import SearchBar from "../components/ui/SearchBar";
import FilterChips, {
  type Filter,
} from "../components/ui/FilterChips";

import { useWardrobe } from "../features/wardrobe/hooks";
import ClothingCard from "../features/wardrobe/components/ClothingCard";

export default function Wardrobe() {
  const { items } = useWardrobe();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const filteredItems = useMemo(() => {
    let data = [...items];

    switch (filter) {
      case "Favorites":
        data = data.filter((item) => item.favorite);
        break;

      case "Tops":
        data = data.filter((item) =>
          [
            "T-Shirt",
            "Shirt",
            "Polo",
            "Hoodie",
            "Sweater",
            "Jacket",
          ].includes(item.category)
        );
        break;

      case "Bottoms":
        data = data.filter((item) =>
          [
            "Jeans",
            "Pants",
            "Shorts",
            "Joggers",
          ].includes(item.category)
        );
        break;

      case "Shoes":
        data = data.filter((item) =>
          ["Shoes", "Sneakers"].includes(item.category)
        );
        break;

      case "All":
      default:
        break;
    }

    const query = search.trim().toLowerCase();

    if (query) {
      data = data.filter((item) =>
        [
          item.name,
          item.brand,
          item.category,
          item.color,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    return data;
  }, [items, search, filter]);

  return (
    <>
      <Page>
        <SectionTitle
          title="Wardrobe"
          subtitle={`${filteredItems.length} item${
            filteredItems.length !== 1 ? "s" : ""
          }`}
        />

        <div className="mt-6 space-y-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search clothes..."
          />

          <FilterChips
            value={filter}
            onChange={setFilter}
          />
        </div>

        {filteredItems.length === 0 ? (
          <EmptyState
            icon={<Shirt size={48} />}
            title={
              search || filter !== "All"
                ? "No matching clothes"
                : "No Clothes Yet"
            }
            description={
              search || filter !== "All"
                ? "Try another search or filter."
                : "Tap the + button to add your first clothing item."
            }
          />
        ) : (
          <div className="mt-6 space-y-4">
            {filteredItems.map((item) => (
              <ClothingCard
                key={item.id}
                item={item}
              />
            ))}
          </div>
        )}
      </Page>

      <FloatingActionButton />
    </>
  );
}