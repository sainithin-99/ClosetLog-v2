import { ImagePlus } from "lucide-react";

interface Props {
  image?: string;
  onChange: (value: string) => void;
}

export default function ImagePicker({
  image,
  onChange,
}: Props) {
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      onChange(reader.result as string);
    };

    reader.readAsDataURL(file);
  }

  return (
    <label className="flex h-56 cursor-pointer items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-neutral-300 bg-neutral-100">
      {image ? (
        <img
          src={image}
          alt="preview"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="text-center">
          <ImagePlus
            size={42}
            className="mx-auto mb-3 text-neutral-400"
          />

          <p className="text-neutral-500">
            Tap to choose image
          </p>
        </div>
      )}

      <input
        hidden
        type="file"
        accept="image/*"
        onChange={handleChange}
      />
    </label>
  );
}