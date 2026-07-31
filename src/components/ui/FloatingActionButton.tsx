import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function FloatingActionButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/wardrobe/new")}
      className="fixed bottom-28 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-xl transition active:scale-95"
    >
      <Plus size={24} />
    </button>
  );
}