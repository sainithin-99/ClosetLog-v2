import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Page from "../components/ui/Page";
import SectionTitle from "../components/ui/SectionTitle";

import ClothingForm from "../features/wardrobe/components/ClothingForm";

import { addClothing } from "../features/wardrobe/repository";
import {
  CATEGORIES,
  COLORS,
  SIZES,
} from "../features/wardrobe/constants";

import type {
  ClothingCategory,
} from "../features/wardrobe/types";

interface ClothingFormData {
  name: string;
  brand: string;
  category: ClothingCategory;
  color: string;
  size: string;
  image: string;
}

export default function AddClothing() {
  const navigate = useNavigate();

  const [form, setForm] =
    useState<ClothingFormData>({
      name: "",
      brand: "",
      category: CATEGORIES[0],
      color: COLORS[0],
      size: SIZES[2],
      image: "",
    });

  async function save() {
    if (!form.name.trim()) return;

    await addClothing({
      ...form,
      favorite: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    navigate("/wardrobe");
  }

  return (
    <Page>
      <SectionTitle
        title="New Clothing"
        subtitle="Add a wardrobe item"
      />

      <ClothingForm
        value={form}
        onChange={setForm}
        onSubmit={save}
        submitText="Save Item"
      />
    </Page>
  );
}