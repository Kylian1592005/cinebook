import { NavLink } from "react-router";
import logo from "../assets/logo.png";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "bg-primary/10 font-semibold text-primary"
    : "text-base-content/80 hover:bg-base-200 hover:text-primary";

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" ? "dark" : "light";
  });

  const themeLabel =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="navbar sticky top-0 z-20 border-b border-base-300 bg-base-100/95 px-4 backdrop-blur">
      <div className="navbar-start">
        <NavLink
          to="/"
          end
          className="btn btn-ghost gap-2 px-2 text-xl font-bold tracking-tight text-primary"
        >
          <img
            src={logo}
            alt="CineBook logo"
            className="h-7 w-7 shrink-0 object-contain"
          />
          <span>CineBook</span>
        </NavLink>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-1 px-1 font-medium">
          <li>
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/movies" className={navLinkClass}>
              Movies
            </NavLink>
          </li>
          <li>
            <NavLink to="/my-bookings" className={navLinkClass}>
              My Bookings
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="navbar-end gap-2">
        <button
          type="button"
          onClick={handleToggleTheme}
          className="btn btn-ghost btn-sm capitalize"
          aria-label={themeLabel}

        >
          {theme === "light" ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </button>

        <NavLink
          to="/sign-in"
          className={({ isActive }) =>
            `btn btn-sm ${isActive ? "btn-primary" : "btn-outline btn-primary"}`
          }
        >
          Sign In
        </NavLink>
      </div>
    </div>
  );
}
