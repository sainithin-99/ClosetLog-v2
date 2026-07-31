import type { ClothingCategory } from "./types";

export const CATEGORIES: ClothingCategory[] = [
  "T-Shirt",
  "Shirt",
  "Polo",
  "Hoodie",
  "Sweater",
  "Jacket",
  "Jeans",
  "Pants",
  "Shorts",
  "Joggers",
  "Shoes",
  "Sneakers",
  "Cap",
  "Accessories",
];

export const COLORS = [
  "Black",
  "White",
  "Blue",
  "Grey",
  "Green",
  "Red",
  "Brown",
  "Beige",
  "Pink",
  "Purple",
] as const;

export const SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
] as const;