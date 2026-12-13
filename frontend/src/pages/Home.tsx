import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import HeroSection from "../components/HeroSection";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, getUpcomingMovies } from "../service/movieService";

function MovieSectionSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="card border border-base-300 bg-base-100 shadow-sm"
        >
          <div className="skeleton h-64 w-full rounded-b-none" />
          <div className="card-body gap-3 p-4">
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-8 w-24 self-end" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const {
    data: popularMovies,
    isLoading: isPopularLoading,
    isError: isPopularError,
    error: popularError,
    refetch: refetchPopular,
  } = useQuery({
    queryKey: ["popularMovies"],
    queryFn: getPopularMovies,
  });

  const {
    data: upcomingMovies,
    isLoading: isUpcomingLoading,
    isError: isUpcomingError,
    error: upcomingError,
    refetch: refetchUpcoming,
  } = useQuery({
    queryKey: ["upcomingMovies"],
    queryFn: getUpcomingMovies,
  });

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pb-14 sm:px-6">
      <HeroSection />

      {/* Now Showing */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-base-300 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold tracking-tight">Popular Movies</h2>
              <span className="badge badge-outline badge-sm">Popular</span>
            </div>
            <p className="text-sm text-base-content/60">
              Top movies currently playing in theaters
            </p>
          </div>
          <Link to="/movies" className="btn btn-ghost btn-sm text-primary">
            See All →
          </Link>
        </div>

        {isPopularLoading ? (
          <MovieSectionSkeleton />
        ) : isPopularError ? (
          <div role="alert" className="alert alert-error">
            <span>{popularError.message}</span>
            <button
              type="button"
              onClick={() => refetchPopular()}
              className="btn btn-sm"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularMovies?.results.slice(0, 3).map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>

      {/* Coming Soon */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-base-300 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold tracking-tight">Coming Soon</h2>
              <span className="badge badge-outline badge-sm">Upcoming</span>
            </div>
            <p className="text-sm text-base-content/60">
              Get ready for upcoming releases
            </p>
          </div>
          <Link to="/movies" className="btn btn-outline btn-primary btn-sm">
            View All Movies
          </Link>
        </div>

        {isUpcomingLoading ? (
          <MovieSectionSkeleton />
        ) : isUpcomingError ? (
          <div role="alert" className="alert alert-error">
            <span>{upcomingError.message}</span>
            <button
              type="button"
              onClick={() => refetchUpcoming()}
              className="btn btn-sm"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingMovies?.results.slice(0, 3).map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}