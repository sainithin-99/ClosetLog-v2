import { useMemo, useState } from "react";
import { Shirt } from "lucide-react";

import Page from "../components/ui/Page";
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

      case "T-Shirts":
        data = data.filter(
          (item) => item.category === "T-Shirt"
        );
        break;

      case "Shirts":
        data = data.filter((item) =>
          ["Shirt", "Polo"].includes(item.category)
        );
        break;

      case "Pants":
        data = data.filter((item) =>
          ["Jeans", "Pants", "Shorts"].includes(
            item.category
          )
        );
        break;

      case "Tracks":
        data = data.filter((item) =>
          ["Joggers"].includes(item.category)
        );
        break;

      case "Shoes":
        data = data.filter((item) =>
          ["Shoes", "Sneakers"].includes(
            item.category
          )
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
        <div className="sticky top-20 z-20 -mx-5 bg-[#F6F7FB]/95 px-5 pb-4 backdrop-blur-xl dark:bg-neutral-900/95">

          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search clothes..."
          />

          <div className="mt-4">
            <FilterChips
              value={filter}
              onChange={setFilter}
            />
          </div>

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
                : "Tap + to add your first clothing item."
            }
          />
        ) : (
          <div className="mt-8 space-y-6">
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