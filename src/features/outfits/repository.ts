import { db } from "../../database/db";
import type { Outfit } from "./types";

export async function getAllOutfits() {
  return db.outfits.orderBy("createdAt").reverse().toArray();
}

export async function getOutfit(id: number) {
  return db.outfits.get(id);
}

export async function addOutfit(outfit: Omit<Outfit, "id">) {
  return db.outfits.add(outfit);
}

export async function updateOutfit(
  id: number,
  outfit: Partial<Outfit>
) {
  return db.outfits.update(id, {
    ...outfit,
    updatedAt: new Date(),
  });
}

export async function deleteOutfit(id: number) {
  return db.outfits.delete(id);
}