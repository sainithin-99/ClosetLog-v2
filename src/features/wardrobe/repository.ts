import { db } from "../../database/db";
import type { ClothingItem } from "./types";

export async function getAllClothes() {
  return db.wardrobe.orderBy("createdAt").reverse().toArray();
}

export async function addClothing(item: ClothingItem) {
  return db.wardrobe.add(item);
}

export async function deleteClothing(id: number) {
  return db.wardrobe.delete(id);
}

export async function updateClothing(
  id: number,
  item: Partial<ClothingItem>
) {
  return db.wardrobe.update(id, item);
}