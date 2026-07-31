import { useLiveQuery } from "dexie-react-hooks";

import { getAllOutfits } from "./repository";

export function useOutfits() {
  const outfits =
    useLiveQuery(getAllOutfits, []) ?? [];

  return {
    outfits,
  };
}