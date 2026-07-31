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
  return db.wardrobe.update(id, {
    ...item,
    updatedAt: new Date(),
  });
}
export async function toggleFavorite(
  id: number,
  favorite: boolean
) {
  return db.wardrobe.update(id, {
    favorite,
    updatedAt: new Date(),
  });
}
export async function getClothingById(id: number) {
  return db.wardrobe.get(id);
}
