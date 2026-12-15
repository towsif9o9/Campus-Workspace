import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

// Every page is drawn inside this: navbar on top, page content in the middle, footer below
export default function Layout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
        <Outlet />
      </main>
      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        Campus Workspace, built for CSE-2340 Software Development I.
      </footer>
    </div>
  );
}
