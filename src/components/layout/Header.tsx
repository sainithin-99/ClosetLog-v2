import { Bell } from "lucide-react";

export default function Header() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  return (
    <header
      className="
        sticky
        top-0
        z-40
        border-b
        border-neutral-200/50
        bg-white/80
        backdrop-blur-2xl
      "
    >
      <div className="mx-auto flex h-20 max-w-md items-center justify-between px-5">
        <div>
          <p className="text-sm font-medium text-neutral-500">
            {greeting} 👋
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-neutral-900">
            ClosetLog
          </h1>
        </div>

        <button
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-neutral-100
            transition
            active:scale-95
          "
        >
          <Bell
            size={20}
            className="text-neutral-700"
          />
        </button>
      </div>
    </header>
  );
}