import {
  House,
  Shirt,
  Sparkles,
  ShirtIcon,
  ChartColumn,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", icon: House, label: "Home" },
  { to: "/wardrobe", icon: Shirt, label: "Wardrobe" },
  { to: "/outfits", icon: Sparkles, label: "Outfits" },
  { to: "/laundry", icon: ShirtIcon, label: "Laundry" },
  { to: "/statistics", icon: ChartColumn, label: "Stats" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 w-full max-w-md -translate-x-1/2 border-t bg-white">
      <div className="grid grid-cols-6">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-3 text-xs ${
                isActive ? "text-black" : "text-gray-400"
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}