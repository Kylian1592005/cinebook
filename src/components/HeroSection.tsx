import { Link } from "react-router";

export default function HeroSection() {
  return (
    <section
      className="hero min-h-[75vh] overflow-hidden rounded-box"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)",
      }}
    >
      <div className="hero-overlay bg-opacity-65"></div>
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold leading-tight">
            Your Next Movie Adventure Starts Here
          </h1>
          <p className="mb-6 text-neutral-content/90">
            Check today&apos;s showtimes, grab the best seats in the hall, and
            lock in your tickets in seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/movies" className="btn btn-primary">
              Explore Movies
            </Link>
            <Link to="/my-bookings" className="btn btn-outline btn-primary">
              My Bookings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
