import {
  House,
  Shirt,
  Sparkles,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import clsx from "clsx";

const tabs = [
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
    to: "/settings",
    icon: Settings,
    label: "Settings",
  },
];

export default function BottomNavigation() {
  return (
    <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-5">
      <div className="flex w-full max-w-sm items-center justify-around rounded-full border border-white/40 bg-white/80 p-2 shadow-2xl backdrop-blur-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                clsx(
                  "flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300",
                  isActive
                    ? "bg-black text-white shadow-lg scale-105"
                    : "text-neutral-500 hover:bg-neutral-100"
                )
              }
            >
              <Icon size={22} />
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}