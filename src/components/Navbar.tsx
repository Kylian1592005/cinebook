import { NavLink } from "react-router";
import logo from "../assets/logo.png";
import searchIcon from "../assets/search.png";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "active font-semibold text-primary"
    : "text-base-content/80 hover:text-primary";

export default function Navbar() {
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
        <label className="input input-bordered input-sm hidden w-56 items-center gap-2 md:flex">
          <img
            src={searchIcon}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 shrink-0 object-contain"
          />
          <input
            type="search"
            placeholder="Search movies..."
            className="grow"
          />
        </label>

        <button
          type="button"
          aria-label="Search movies"
          className="btn btn-ghost btn-sm btn-circle md:hidden"
        >
          <img
            src={searchIcon}
            alt=""
            aria-hidden="true"
            className="h-5 w-5 shrink-0 object-contain"
          />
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
