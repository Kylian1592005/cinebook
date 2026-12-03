import { Link } from "react-router";

export default function HeroSection() {
  return (
    <section
      className="hero relative min-h-[60vh] overflow-hidden rounded-box border border-base-300 bg-cover bg-center shadow-lg sm:min-h-[70vh] lg:min-h-[75vh]"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=1600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)",
      }}
    >
      <div className="hero-overlay bg-gradient-to-t from-black/90 via-black/70 to-black/45"></div>

      <div className="hero-content relative z-10 w-full px-4 py-12 text-center text-neutral-content sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-sm sm:mb-4 sm:px-3.5 sm:text-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-primary"></span>
            Now Showing in IMAX &amp; Standard Halls
          </div>

          <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:mb-5 sm:text-5xl lg:text-6xl">
            Your Next Movie Adventure Starts Here
          </h1>

          <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-white/80 sm:mb-8 sm:text-base lg:text-lg">
            Check today&apos;s showtimes, grab the best seats in the hall, and
            lock in your tickets in seconds.
          </p>

          <div className="mx-auto flex max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
            <Link
              to="/movies"
              className="btn btn-primary btn-md shadow-md sm:btn-lg"
            >
              Explore Movies
            </Link>
            <Link
              to="/my-bookings"
              className="btn btn-outline btn-md border-white/30 text-white hover:border-white hover:bg-white hover:text-neutral sm:btn-lg"
            >
              My Bookings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
