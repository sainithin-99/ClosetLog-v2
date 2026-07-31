import { Sparkles } from "lucide-react";

export default function DashboardHero() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-black via-neutral-900 to-neutral-800 p-6 text-white shadow-xl">
      <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles size={18} />
          <span className="text-sm font-medium opacity-80">
            ClosetLog Premium
          </span>
        </div>

        <h1 className="text-3xl font-bold">
          {greeting} 👋
        </h1>

        <p className="mt-2 text-white/80">
          Your wardrobe is ready.
        </p>
      </div>
    </div>
  );
}