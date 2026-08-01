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