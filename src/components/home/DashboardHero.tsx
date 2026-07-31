import {
  CalendarDays,
  Shirt,
  Sparkles,
} from "lucide-react";

export default function DashboardHero() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-slate-950 via-slate-900 to-blue-900 p-7 text-white shadow-[0_20px_60px_rgba(15,23,42,0.35)]">

      {/* Background Glow */}

      <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-violet-500/15 blur-3xl" />

      <div className="relative z-10">

        {/* Top */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 backdrop-blur-xl">
            <Sparkles size={16} />

            <span className="text-xs font-semibold tracking-wide">
              ClosetLog
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-white/80">
            <CalendarDays size={16} />
            <span>{today}</span>
          </div>

        </div>

        {/* Greeting */}

        <div className="mt-8">

          <h1 className="text-4xl font-bold tracking-tight">
            {greeting} 👋
          </h1>

          <p className="mt-3 max-w-xs text-base leading-relaxed text-white/75">
            Your wardrobe is organized and ready for today.
          </p>

        </div>

        {/* Bottom Card */}

        <div className="mt-8 rounded-3xl bg-white/10 p-4 backdrop-blur-xl">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Shirt size={28} />
            </div>

            <div>

              <p className="text-sm text-white/70">
                Today's Status
              </p>

              <h2 className="mt-1 text-xl font-semibold">
                Ready to Dress
              </h2>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}