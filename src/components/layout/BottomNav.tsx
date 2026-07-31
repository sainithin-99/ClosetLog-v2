import {
  ChartColumn,
  House,
  Settings,
  Shirt,
  ShirtIcon,
  Sparkles,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  {
    to: "/",
    icon: House,
    label: "Home",
  },
  {
    to: "/wardrobe",
    icon: Shirt,
    label: "Wardrobe",
  },
  {
    to: "/outfits",
    icon: Sparkles,
    label: "Outfits",
  },
  {
    to: "/laundry",
    icon: ShirtIcon,
    label: "Laundry",
  },
  {
    to: "/statistics",
    icon: ChartColumn,
    label: "Stats",
  },
  {
    to: "/settings",
    icon: Settings,
    label: "Settings",
  },
];

export default function BottomNav() {
  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-full max-w-md -translate-x-1/2 px-4">
      <nav className="rounded-3xl border border-neutral-200 bg-white/90 shadow-xl backdrop-blur-xl">
        <div className="grid grid-cols-6">
          {items.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-3xl py-3 transition-all ${
                  isActive
                    ? "text-black"
                    : "text-neutral-400 hover:text-neutral-700"
                }`
              }
            >
              <Icon size={20} />

              <span className="text-[11px] font-medium">
                {label}
              </span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}