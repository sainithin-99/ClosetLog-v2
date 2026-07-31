import Dexie, { type Table } from "dexie";
import type { ClothingItem } from "../features/wardrobe/types";

export class ClosetDatabase extends Dexie {
  wardrobe!: Table<ClothingItem, number>;

  constructor() {
    super("ClosetLog");

    this.version(1).stores({
      wardrobe:
        "++id,name,brand,category,color,favorite,createdAt",
    });

    this.version(2).stores({
      wardrobe:
        "++id,name,brand,category,color,favorite,createdAt",
    });
  }
}

export const db = new ClosetDatabase();