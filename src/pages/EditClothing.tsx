import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Page from "../components/ui/Page";
import SectionTitle from "../components/ui/SectionTitle";

import ClothingForm from "../features/wardrobe/components/ClothingForm";

import {
  getClothingById,
  updateClothing,
} from "../features/wardrobe/repository";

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

export default function EditClothing() {
  const { id } = useParams();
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

  useEffect(() => {
    load();
  }, []);

  async function load() {
    if (!id) return;

    const item = await getClothingById(Number(id));

    if (!item) return;

    setForm({
      name: item.name,
      brand: item.brand,
      category: item.category,
      color: item.color,
      size: item.size,
      image: item.image ?? "",
    });
  }

  async function save() {
    if (!id) return;

    await updateClothing(Number(id), form);

    navigate(`/wardrobe/${id}`);
  }

  return (
    <Page>
      <SectionTitle
        title="Edit Clothing"
        subtitle="Update your item"
      />

      <ClothingForm
        value={form}
        onChange={setForm}
        onSubmit={save}
        submitText="Save Changes"
      />
    </Page>
  );
}