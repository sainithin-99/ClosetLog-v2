import clsx from "clsx";

export type Filter =
  | "All"
  | "Favorites"
  | "T-Shirts"
  | "Shirts"
  | "Pants"
  | "Tracks"
  | "Shoes";

interface Props {
  value: Filter;
  onChange: (value: Filter) => void;
}

const filters: Filter[] = [
  "All",
  "Favorites",
  "T-Shirts",
  "Shirts",
  "Pants",
  "Tracks",
  "Shoes",
];

export default function FilterChips({
  value,
  onChange,
}: Props) {
  return (
    <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={clsx(
            "whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95",
            value === filter
              ? "bg-black text-white shadow-lg dark:bg-white dark:text-black"
              : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}