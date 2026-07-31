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
    <nav
      className="
        fixed
        bottom-4
        left-1/2
        z-50
        w-[calc(100%-24px)]
        max-w-md
        -translate-x-1/2
      "
      style={{
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div
        className="
          flex
          items-center
          justify-around
          rounded-[30px]
          border
          border-white/60
          bg-white/80
          px-2
          py-2
          shadow-[0_12px_40px_rgba(0,0,0,0.12)]
          backdrop-blur-3xl
        "
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <NavLink key={tab.to} to={tab.to}>
              {({ isActive }) => (
                <div
                  className={clsx(
                    "flex w-16 flex-col items-center rounded-2xl py-2 transition-all duration-300",
                    isActive
                      ? "bg-black text-white"
                      : "text-neutral-500"
                  )}
                >
                  <Icon
                    size={20}
                    strokeWidth={2.3}
                  />

                  <span
                    className={clsx(
                      "mt-1 text-[11px] font-medium",
                      isActive && "text-white"
                    )}
                  >
                    {tab.label}
                  </span>
                </div>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}