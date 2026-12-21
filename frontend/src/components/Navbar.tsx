import { NavLink } from "react-router";
import logo from "../assets/logo.png";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

type Theme = "light" | "dark";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "rounded-lg bg-primary/10 font-semibold text-primary"
    : "rounded-lg text-base-content/80 transition-colors hover:bg-base-200 hover:text-primary";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    <div className="navbar sticky top-0 z-20 border-b border-base-300 bg-base-100/95 px-4 shadow-sm backdrop-blur">
      <div className="navbar-start">
        <NavLink
          to="/"
          end
          className="btn btn-ghost gap-2 px-2 text-xl font-bold tracking-tight text-primary transition-transform hover:scale-[1.02]"
          onClick={() => setMobileMenuOpen(false)}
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
        <div className="relative lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="btn btn-ghost btn-sm btn-square"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
          {mobileMenuOpen && (
            <ul
              id="mobile-navigation"
              className="menu absolute right-0 top-full z-30 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl"
            >
              <li>
                <NavLink
                  to="/"
                  end
                  className={navLinkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/movies"
                  className={navLinkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Movies
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/my-bookings"
                  className={navLinkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Bookings
                </NavLink>
              </li>

              {/* Mobile Auth Buttons */}
              <li className="mt-2 border-t border-base-300 pt-2">
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `btn btn-sm w-full rounded-full ${
                      isActive ? "btn-primary" : "btn-outline btn-primary"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </NavLink>
              </li>
              <li className="mt-1.5">
                <NavLink
                  to="/register"
                  className="btn btn-primary btn-sm w-full rounded-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </NavLink>
              </li>
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={handleToggleTheme}
          className="btn btn-ghost btn-sm btn-square"
          aria-label={themeLabel}
          title={themeLabel}
        >
          {theme === "light" ? (
            <Moon className="h-5 w-5" />
          ) : (
            <Sun className="h-5 w-5" />
          )}
        </button>

        {/* Desktop / Tablet Auth Buttons */}
        <NavLink
          to="/login"
          className={({ isActive }) =>
            `btn btn-sm hidden rounded-full px-5 sm:inline-flex ${
              isActive ? "btn-primary" : "btn-outline btn-primary"
            }`
          }
          onClick={() => setMobileMenuOpen(false)}
        >
          Sign In
        </NavLink>

        <NavLink
          to="/register"
          className={({ isActive }) =>
            `btn btn-sm hidden rounded-full px-5 sm:inline-flex ${
              isActive ? "btn-primary" : "btn-primary"
            }`
          }
          onClick={() => setMobileMenuOpen(false)}
        >
          Register
        </NavLink>
      </div>
    </div>
  );
}
