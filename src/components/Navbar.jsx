import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { user, isMember, logout } = useAuth();
  const navigate = useNavigate();

  const links = isMember
    ? [["/", "Home"], ["/dashboard", "Dashboard"], ["/notes", "My Notes"]]
    : [["/", "Home"], ["/login", "Sign in"], ["/register", "Register"]];

  async function handleSignOut() {
    await logout();
    navigate("/");
  }

  return (
    <header className="border-b border-slate-800 bg-slate-900">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="text-lg font-semibold">
          Campus Workspace
        </Link>

        {/* On phones the links drop to their own row (order-3) */}
        <nav className="order-3 flex w-full gap-5 sm:order-none sm:w-auto">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                cn(
                  "border-b-2 py-1 text-sm",
                  isActive ? "border-indigo-400 text-indigo-300" : "border-transparent text-slate-400 hover:text-slate-100"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {isMember && (
          <div className="flex items-center gap-3">
            <span className="max-w-[10rem] truncate text-sm text-slate-400 sm:max-w-[14rem]">{user.email}</span>
            <Button size="sm" variant="outline" onClick={handleSignOut}>
              Sign out
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
