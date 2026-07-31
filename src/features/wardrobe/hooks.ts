import { useEffect, useState } from "react";
import { liveQuery } from "dexie";
import { db } from "../../database/db";
import type { ClothingItem } from "./types";

export function useWardrobe() {
  const [items, setItems] = useState<ClothingItem[]>([]);

  useEffect(() => {
    const subscription = liveQuery(() =>
      db.wardrobe.orderBy("createdAt").reverse().toArray()
    ).subscribe({
      next: setItems,
      error: console.error,
    });

    return () => subscription.unsubscribe();
  }, []);

  return { items };
}