import { Outlet } from "react-router-dom";
import Header from "./Header";
import BottomNav from "./BottomNav";

export default function AppShell() {
  return (
    <div className="min-h-screen bg-[#ECECEC]">
      <div
        className="
          mx-auto
          min-h-screen
          max-w-md
          bg-[#F7F7F9]
          shadow-2xl
        "
      >
        <Header />

        <main
          className="
            flex-1
            px-5
            pt-6
            pb-36
          "
        >
          <Outlet />
        </main>

        <BottomNav />
      </div>
    </div>
  );
}