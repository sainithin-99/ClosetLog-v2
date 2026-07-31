import clsx from "clsx";

export type Filter =
  | "All"
  | "Favorites"
  | "Tops"
  | "Bottoms"
  | "Shoes";

interface Props {
  value: Filter;
  onChange: (value: Filter) => void;
}

const filters: Filter[] = [
  "All",
  "Favorites",
  "Tops",
  "Bottoms",
  "Shoes",
];

export default function FilterChips({
  value,
  onChange,
}: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={clsx(
            "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all",
            value === filter
              ? "bg-black text-white"
              : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100"
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}