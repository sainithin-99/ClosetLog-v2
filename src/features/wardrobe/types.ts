export type ClothingCategory =
  | "T-Shirt"
  | "Shirt"
  | "Polo"
  | "Hoodie"
  | "Sweater"
  | "Jacket"
  | "Jeans"
  | "Pants"
  | "Shorts"
  | "Joggers"
  | "Shoes"
  | "Sneakers"
  | "Cap"
  | "Accessories";

export interface ClothingItem {
  id?: number;

  name: string;

  brand: string;

  category: ClothingCategory;

  color: string;

  size: string;

  image?: string;

  notes?: string;

  favorite: boolean;

  createdAt: Date;

  updatedAt: Date;
}