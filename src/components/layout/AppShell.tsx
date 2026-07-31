import { Outlet } from "react-router-dom";
import Header from "./Header";
import BottomNav from "./BottomNav";

export default function AppShell() {
  return (
    <div className="min-h-screen bg-neutral-100">
      <div className="mx-auto flex min-h-screen max-w-md flex-col bg-neutral-50">
        <Header />

        <main className="flex-1 px-5 pt-4 pb-28">
          <Outlet />
        </main>

        <BottomNav />
      </div>
    </div>
  );
}