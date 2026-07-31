import Dexie, { type Table } from "dexie";

import type { ClothingItem } from "../features/wardrobe/types";
import type { Outfit } from "../features/outfits/types";

export class ClosetDatabase extends Dexie {
  wardrobe!: Table<ClothingItem, number>;

  outfits!: Table<Outfit, number>;

  constructor() {
    super("ClosetLog");

    this.version(1).stores({
      wardrobe:
        "++id,name,brand,category,color,favorite,createdAt",
    });

    this.version(2).stores({
      wardrobe:
        "++id,name,brand,category,color,favorite,createdAt",

      outfits:
        "++id,name,favorite,createdAt",
    });
  }
}

export const db = new ClosetDatabase();