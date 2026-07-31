import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";
import Header from "./Header";

export default function AppShell() {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-white shadow-xl">
      <Header />

      <main className="flex-1 p-5 pb-24">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
}