import { Plus } from "lucide-react";

interface Props {
  onClick?: () => void;
}

export default function FloatingActionButton({
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-xl transition active:scale-95"
    >
      <Plus size={24} />
    </button>
  );
}