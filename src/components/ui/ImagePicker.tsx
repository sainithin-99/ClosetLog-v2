import { Camera, ImagePlus, Trash2 } from "lucide-react";

interface Props {
  image?: string;
  onChange: (value: string) => void;
}

export default function ImagePicker({
  image,
  onChange,
}: Props) {
  async function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    const compressed = await compressImage(file);

    onChange(compressed);
  }

  return (
    <div className="space-y-4">
      <label className="group relative flex h-72 cursor-pointer items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-neutral-300 bg-neutral-100 transition hover:border-black dark:border-neutral-700 dark:bg-neutral-900">

        {image ? (
          <>
            <img
              src={image}
              alt="Preview"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/20 opacity-0 transition group-hover:opacity-100" />

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium backdrop-blur dark:bg-neutral-900/90">
              <Camera size={18} />
              Change Photo
            </div>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow dark:bg-neutral-800">
              <ImagePlus size={30} />
            </div>

            <h3 className="font-semibold">
              Add Clothing Photo
            </h3>

            <p className="mt-2 text-sm text-neutral-500">
              Camera or Gallery
            </p>
          </div>
        )}

        <input
          hidden
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleChange}
        />
      </label>

      {image && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 py-3 text-red-500 transition hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
        >
          <Trash2 size={18} />
          Remove Photo
        </button>
      )}
    </div>
  );
}

async function compressImage(
  file: File
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();

    img.onload = () => {
      const MAX = 900;

      let width = img.width;
      let height = img.height;

      if (width > height && width > MAX) {
        height *= MAX / width;
        width = MAX;
      } else if (height > MAX) {
        width *= MAX / height;
        height = MAX;
      }

      const canvas =
        document.createElement("canvas");

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d")!;

      ctx.drawImage(
        img,
        0,
        0,
        width,
        height
      );

      resolve(
        canvas.toDataURL(
          "image/webp",
          0.8
        )
      );
    };

    img.src = URL.createObjectURL(file);
  });
}