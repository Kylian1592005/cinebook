import { Link } from "react-router";
import type { Movie } from "../types/Movie";

type MovieCardProps = {
  movie: Movie;
};

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="card overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <figure className="h-64 w-full bg-base-200">
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-full w-full object-cover"
        />
      </figure>
      <div className="card-body justify-between p-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-base-content/60">
              {movie.releaseDate}
            </span>
            <span className="badge badge-warning badge-sm font-semibold">
              ★ {movie.rating.toFixed(1)}
            </span>
          </div>
          <h2 className="card-title text-lg font-bold">{movie.title}</h2>
          <p className="text-sm text-base-content/70">
            Browse showtimes and reserve seats for {movie.title}.
          </p>
        </div>
        <div className="card-actions justify-end pt-3">
          <Link to="/movies" className="btn btn-primary btn-sm">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
