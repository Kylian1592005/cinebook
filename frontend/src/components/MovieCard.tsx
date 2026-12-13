import { useState } from "react";
import { Link } from "react-router";
import type { TMDBMovie } from "../types/TMDBMovie";

type MovieCardProps = {
  movie: TMDBMovie;
};

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie }: MovieCardProps) {
  const [imgError, setImgError] = useState(false);

  const rawPoster = movie.poster_path?.trim();
  const posterUrl =
    !rawPoster || imgError
      ? null
      : rawPoster.startsWith("http")
        ? rawPoster
        : `${TMDB_IMAGE_BASE_URL}${rawPoster.startsWith("/") ? rawPoster : `/${rawPoster}`}`;

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="card card-compact group border border-base-300 bg-base-100 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
    >
      <figure className="relative h-[400px] w-full overflow-hidden bg-base-200">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center text-xs text-base-content/50">
            No Poster
          </div>
        )}
        <span className="badge badge-warning badge-sm absolute top-2.5 right-2.5 font-semibold shadow">
          ★ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
        </span>
      </figure>

      <div className="card-body gap-2 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-base-content/60">
          <span>{movie.release_date || "TBA"}</span>
        </div>

        <h2 className="card-title line-clamp-1 text-base font-bold group-hover:text-primary">
          {movie.title}
        </h2>

        <p className="line-clamp-2 text-xs leading-relaxed text-base-content/70">
          {movie.overview ||
            `Browse showtimes and reserve seats for ${movie.title}.`}
        </p>

        <div className="card-actions mt-auto items-center justify-between pt-2">
          <span className="text-xs text-base-content/60">Details</span>
          <span className="btn btn-primary btn-xs sm:btn-sm">Book Now</span>
        </div>
      </div>
    </Link>
  );
}
