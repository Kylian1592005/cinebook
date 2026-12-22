import { NavLink } from "react-router";
import logo from "../assets/logo.png";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, UserRound, X } from "lucide-react";

type Theme = "light" | "dark";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "inline-flex items-center rounded-xl bg-primary/10 px-3 py-2 text-sm font-semibold text-primary"
    : "inline-flex items-center rounded-xl px-3 py-2 text-sm text-base-content/75 transition-colors hover:bg-base-200 hover:text-base-content";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (!accountMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !accountMenuRef.current?.contains(event.target)
      ) {
        setAccountMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAccountMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [accountMenuOpen]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-base-300/80 bg-base-100/95 shadow-sm backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6"
      >
        <NavLink
          to="/"
          end
          className="inline-flex shrink-0 items-center gap-2.5 rounded-xl text-lg font-bold tracking-tight text-primary transition-opacity hover:opacity-80 sm:text-xl"
          onClick={closeMenus}
        >
          <img
            src={logo}
            alt=""
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span>CineBook</span>
        </NavLink>

        <ul className="hidden items-center gap-1 lg:flex">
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

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setAccountMenuOpen(false);
              setMobileMenuOpen((open) => !open);
            }}
            className="btn btn-ghost btn-square btn-sm rounded-full lg:hidden"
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

          <button
            type="button"
            onClick={handleToggleTheme}
            className="btn btn-ghost btn-square btn-sm rounded-full"
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </button>

          <div className="relative" ref={accountMenuRef}>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setAccountMenuOpen((open) => !open);
              }}
              className="btn btn-ghost btn-square btn-sm rounded-full border border-base-300 bg-base-100 hover:border-primary hover:bg-primary/10"
              aria-label={
                accountMenuOpen ? "Close account menu" : "Open account menu"
              }
              aria-haspopup="true"
              aria-expanded={accountMenuOpen}
              aria-controls="account-menu"
              title="Account"
            >
              <UserRound className="h-5 w-5" />
            </button>
            {accountMenuOpen && (
              <div
                id="account-menu"
                aria-label="Account options"
                className="absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl border border-base-300 bg-base-100 p-2 shadow-xl"
              >
                <div className="border-b border-base-200 px-3 py-2.5">
                  <p className="text-sm font-semibold text-base-content">
                    Your account
                  </p>
                  <p className="mt-0.5 text-xs text-base-content/60">
                    Sign in or create an account
                  </p>
                </div>
                <div className="mt-2 flex flex-col gap-1">
                  <NavLink
                    to="/my-bookings"
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `${navLinkClass({ isActive })} w-full`
                    }
                  >
                    My Bookings
                  </NavLink>
                  <NavLink
                    to="/login"
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `${navLinkClass({ isActive })} w-full`
                    }
                  >
                    Sign In
                  </NavLink>
                  <NavLink
                    to="/register"
                    onClick={closeMenus}
                    className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-content transition-colors hover:bg-primary/90"
                  >
                    Create Account
                  </NavLink>
                </div>
              </div>
            )}
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full z-30 border-b border-base-300 bg-base-100 p-3 shadow-lg lg:hidden"
          >
            <ul className="mx-auto flex max-w-screen-xl flex-col gap-1 sm:px-3">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `${navLinkClass({ isActive })} w-full`
                  }
                  onClick={closeMenus}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/movies"
                  className={({ isActive }) =>
                    `${navLinkClass({ isActive })} w-full`
                  }
                  onClick={closeMenus}
                >
                  Movies
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/my-bookings"
                  className={({ isActive }) =>
                    `${navLinkClass({ isActive })} w-full`
                  }
                  onClick={closeMenus}
                >
                  My Bookings
                </NavLink>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
