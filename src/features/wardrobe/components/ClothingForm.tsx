import Button from "../../../components/ui/Button";
import ImagePicker from "../../../components/ui/ImagePicker";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";

import {
  CATEGORIES,
  COLORS,
  SIZES,
} from "../constants";

import type { ClothingCategory } from "../types";

interface ClothingFormData {
  name: string;
  brand: string;
  category: ClothingCategory;
  color: string;
  size: string;
  image: string;
}

interface Props {
  value: ClothingFormData;
  onChange: (value: ClothingFormData) => void;
  onSubmit: () => void;
  submitText?: string;
}

export default function ClothingForm({
  value,
  onChange,
  onSubmit,
  submitText = "Save",
}: Props) {
  return (
    <div className="space-y-4">
      <ImagePicker
        image={value.image}
        onChange={(image) =>
          onChange({ ...value, image })
        }
      />

      <Input
        placeholder="Clothing name"
        value={value.name}
        onChange={(e) =>
          onChange({
            ...value,
            name: e.target.value,
          })
        }
      />

      <Input
        placeholder="Brand"
        value={value.brand}
        onChange={(e) =>
          onChange({
            ...value,
            brand: e.target.value,
          })
        }
      />

      <Select
        value={value.category}
        onChange={(e) =>
          onChange({
            ...value,
            category: e.target
              .value as ClothingCategory,
          })
        }
      >
        {CATEGORIES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </Select>

      <Select
        value={value.color}
        onChange={(e) =>
          onChange({
            ...value,
            color: e.target.value,
          })
        }
      >
        {COLORS.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </Select>

      <Select
        value={value.size}
        onChange={(e) =>
          onChange({
            ...value,
            size: e.target.value,
          })
        }
      >
        {SIZES.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </Select>

      <Button
        className="w-full"
        onClick={onSubmit}
      >
        {submitText}
      </Button>
    </div>
  );
}