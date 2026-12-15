import { Link } from "react-router";
import type { TMDBMovie } from "../types/TMDBMovie";
import MoviePoster from "./MoviePoster";

type MovieCardProps = {
  movie: TMDBMovie;
};

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="card card-compact group border border-base-300 bg-base-100 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
    >
      <figure className="relative h-[400px] w-full overflow-hidden bg-base-200">
        <MoviePoster
          posterPath={movie.poster_path}
          title={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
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
