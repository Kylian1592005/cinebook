import { Link, useParams } from "react-router";
import { movies } from "../data/movies";

export default function MovieDetails() {
  const { movieId } = useParams();

  const movie = movies.find((item) => String(item.id) === movieId);

  if (!movie) {
    return (
      <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 py-8 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Movie not found
        </h1>
        <p className="mt-1.5 text-sm text-base-content/70">
          We couldn&apos;t find that movie. It may have been removed or the link
          is invalid.
        </p>
        <Link to="/movies" className="btn btn-primary btn-sm mt-4">
          Back to Movies
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl space-y-3 px-4 py-5 sm:px-6">
      <Link
        to="/movies"
        className="btn btn-ghost btn-xs -ml-2 gap-1 text-base-content/70 hover:text-primary"
      >
        ← Back to Movies
      </Link>

      <div className="flex flex-col gap-5 rounded-box border border-base-300 bg-base-100 p-4 shadow-sm sm:p-6 md:flex-row md:items-start md:gap-6">
        <img
          src={movie.poster}
          alt={movie.title}
          className="aspect-[2/3] w-full max-w-[220px] shrink-0 self-center rounded-xl object-cover shadow-md sm:max-w-[240px] md:self-start"
        />

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge badge-primary badge-outline badge-sm">
              {movie.genre}
            </span>
            <span className="badge badge-warning badge-sm font-semibold">
              ★ {movie.rating.toFixed(1)}
            </span>
            <span className="text-xs text-base-content/60">
              Released {movie.releaseDate}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            {movie.title}
          </h1>

          <p className="text-sm leading-relaxed text-base-content/80 sm:text-base">
            {movie.description}
          </p>

          <div className="space-y-1.5 pt-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
              Select Showtime
            </p>
            <div className="flex flex-wrap gap-2">
              {movie.showtimes.map((show) => (
                <Link
                  to={`/movies/${movie.id}/seats/${show.id}`}
                  key={show.id}
                  className="btn btn-outline btn-primary btn-sm rounded-lg font-medium"
                >
                  {show.time}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
