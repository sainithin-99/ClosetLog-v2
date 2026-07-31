export interface Outfit {
  id?: number;

  name: string;

  clothingIds: number[];

  favorite: boolean;

  createdAt: Date;

  updatedAt: Date;
}