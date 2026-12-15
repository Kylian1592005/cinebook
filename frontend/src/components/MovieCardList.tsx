import type { TMDBMovie } from "../types/TMDBMovie";
import type { GenreFilterValue } from "../types/TMDBMovieGenre";
import MovieCard from "./MovieCard";

type MovieCardListProps = {
  currentItems: TMDBMovie[];
  selectedGenre: GenreFilterValue;
  onResetFilters: () => void;
};

export default function MovieCardList({
  currentItems,
  selectedGenre,
  onResetFilters,
}: MovieCardListProps) {
  return (
    <div className="flex w-full flex-col gap-6">
      {currentItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {currentItems.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="card border border-dashed border-base-300 bg-base-200/40">
          <div className="card-body items-center py-12 text-center">
            <p className="text-base font-semibold text-base-content">
              No movies found
            </p>
            <p className="text-sm text-base-content/65">
              No titles match your current search or &ldquo;{selectedGenre}
              &rdquo; filter.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="btn btn-primary btn-sm mt-3"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
