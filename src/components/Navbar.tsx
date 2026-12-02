import { NavLink } from "react-router";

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
          className="btn btn-ghost px-2 text-xl font-bold tracking-tight text-primary"
        >
          CineBook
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
          <svg
            className="h-4 w-4 opacity-50"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
          </svg>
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
          <svg
            className="h-5 w-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
          </svg>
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
