import { useState } from "react";
import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetails } from "../service/movieService";
import { getShowtimes } from "../service/showtimeService";

export default function MovieDetails() {
  const { movieId } = useParams();
  const [imgError, setImgError] = useState(false);

  const numericMovieId = Number(movieId);
  const isValidMovieId = Number.isInteger(numericMovieId) && numericMovieId > 0;

  const {
    data: movieDetails,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["movieDetails", movieId],
    queryFn: () => getMovieDetails(numericMovieId),
    enabled: isValidMovieId,
  });

  if (isLoading) {
    return (
      <section className="mx-auto max-w-5xl space-y-3 px-4 py-5 sm:px-6">
        <div className="skeleton h-6 w-28" />
        <div className="flex flex-col gap-5 rounded-box border border-base-300 bg-base-100 p-4 shadow-sm sm:p-6 md:flex-row md:items-start md:gap-6">
          <div className="skeleton aspect-[2/3] w-full max-w-[220px] shrink-0 self-center rounded-xl sm:max-w-[240px] md:self-start" />
          <div className="min-w-0 flex-1 space-y-4">
            <div className="flex gap-2">
              <div className="skeleton h-5 w-16" />
              <div className="skeleton h-5 w-12" />
              <div className="skeleton h-5 w-28" />
            </div>
            <div className="skeleton h-9 w-2/3" />
            <div className="space-y-2">
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-5/6" />
              <div className="skeleton h-4 w-4/6" />
            </div>
            <div className="flex gap-2 pt-2">
              <div className="skeleton h-12 w-32 rounded-lg" />
              <div className="skeleton h-12 w-32 rounded-lg" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div role="alert" className="alert alert-error shadow-sm">
          <div className="flex-1">
            <h3 className="font-semibold">Failed to load movie details</h3>
            <p className="text-xs opacity-90">
              {error instanceof Error
                ? error.message
                : "An unexpected error occurred."}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => refetch()}
              className="btn btn-sm"
            >
              Retry
            </button>
            <Link to="/movies" className="btn btn-ghost btn-sm">
              Back to Movies
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const movie = movieDetails;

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

  const movieShowtimes = isValidMovieId ? getShowtimes(numericMovieId) : [];

  const posterUrl =
    movie.poster_path && !imgError
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null;

  return (
    <section className="mx-auto max-w-5xl space-y-3 px-4 py-5 sm:px-6">
      <Link
        to="/movies"
        className="btn btn-ghost btn-xs -ml-2 gap-1 text-base-content/70 hover:text-primary"
      >
        ← Back to Movies
      </Link>

      <div className="flex flex-col gap-5 rounded-box border border-base-300 bg-base-100 p-4 shadow-sm sm:p-6 md:flex-row md:items-start md:gap-6">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            onError={() => setImgError(true)}
            className="aspect-[2/3] w-full max-w-[220px] shrink-0 self-center rounded-xl object-cover shadow-md sm:max-w-[240px] md:self-start"
          />
        ) : (
          <div className="flex aspect-[2/3] w-full max-w-[220px] shrink-0 items-center justify-center self-center rounded-xl border border-base-300 bg-base-200 px-4 text-center text-xs text-base-content/50 shadow-sm sm:max-w-[240px] md:self-start">
            No Poster
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {movie.genres.map((genre) => (
              <span
                key={genre.id}
                className="badge badge-primary badge-outline badge-sm"
              >
                {genre.name}
              </span>
            ))}
            <span className="badge badge-warning badge-sm font-semibold">
              ★ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
            </span>
            <span className="text-xs text-base-content/60">
              {movie.runtime ? `${movie.runtime} min` : "Runtime N/A"}
            </span>
            <span className="text-xs text-base-content/60">
              Released {movie.release_date || "TBA"}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            {movie.title}
          </h1>

          <p className="text-sm leading-relaxed text-base-content/80 sm:text-base">
            {movie.overview || "No overview available."}
          </p>

          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
              Select Showtime
            </p>

            {movieShowtimes.length > 0 ? (
              <div className="flex flex-wrap gap-2.5">
                {movieShowtimes.map((show) => (
                  <Link
                    key={show.id}
                    to={`/movies/${movie.id}/seats/${show.id}`}
                    className="btn btn-outline btn-primary h-auto flex-col items-start gap-0.5 rounded-xl px-3.5 py-2 text-left font-normal"
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      <span className="font-semibold">{show.time}</span>
                      <span className="badge badge-neutral badge-xs">
                        {show.format}
                      </span>
                    </div>
                    <span className="text-[11px] opacity-75">
                      {show.date} · {show.hall} · ${show.price}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-base-content/60">
                No showtimes scheduled for this movie yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
