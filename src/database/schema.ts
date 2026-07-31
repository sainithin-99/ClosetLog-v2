import type { ClothingItem } from "../features/wardrobe/types";
import type { Outfit } from "../features/outfits/types";

export interface ClosetLogDB {
  wardrobe: ClothingItem;

  outfits: Outfit;
}