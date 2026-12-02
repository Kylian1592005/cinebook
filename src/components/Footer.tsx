import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200/70 text-base-content">
      <div className="footer mx-auto max-w-screen-xl px-4 py-10 sm:footer-horizontal">
        <aside className="max-w-xs">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-primary"
          >
            CineBook
          </Link>
          <p className="mt-2 text-sm text-base-content/70">
            Browse showtimes, pick your seats, and book movie tickets in
            seconds.
          </p>
        </aside>

        <nav>
          <h6 className="footer-title">Explore</h6>
          <Link to="/" className="link link-hover">
            Home
          </Link>
          <Link to="/movies" className="link link-hover">
            Movies
          </Link>
          <Link to="/my-bookings" className="link link-hover">
            My Bookings
          </Link>
        </nav>

        <nav>
          <h6 className="footer-title">Account</h6>
          <Link to="/sign-in" className="link link-hover">
            Sign In
          </Link>
          <Link to="/sign-in" className="link link-hover">
            Create Account
          </Link>
          <a href="#help" className="link link-hover">
            Help &amp; FAQ
          </a>
        </nav>

        <nav>
          <h6 className="footer-title">Legal</h6>
          <a href="#terms" className="link link-hover">
            Terms of Use
          </a>
          <a href="#privacy" className="link link-hover">
            Privacy Policy
          </a>
          <a href="#refund" className="link link-hover">
            Refund Policy
          </a>
        </nav>
      </div>

      <div className="border-t border-base-300">
        <div className="mx-auto flex max-w-screen-xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-base-content/60 sm:flex-row">
          <p>© {new Date().getFullYear()} CineBook. All rights reserved.</p>
          <p>Made for movie lovers.</p>
        </div>
      </div>
    </footer>
  );
}
