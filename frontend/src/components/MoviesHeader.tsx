import searchIcon from "../assets/search.png";
import type { GenreFilterValue } from "../types/TMDBMovieGenre";
import GenreFilter from "./GenreFilter";

type MoviesHeaderProps = {
  selectedGenre: GenreFilterValue;
  onGenreChange: (genre: GenreFilterValue) => void;
  searchMovie: string;
  onSearchChange: (value: string) => void;
};

export default function MoviesHeader({
  selectedGenre,
  onGenreChange,
  searchMovie,
  onSearchChange,
}: MoviesHeaderProps) {
  return (
    <div className="space-y-5">
      <div className="border-b border-base-300/70 pb-5">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Find Your Next Movie
        </h2>
        <p className="mt-2 text-sm text-base-content/70 sm:text-base">
          Explore movies currently showing and coming soon.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <GenreFilter
          selectedGenre={selectedGenre}
          onGenreChange={onGenreChange}
        />

        <label className="input input-bordered input-sm flex h-9 w-full shrink-0 items-center gap-2 rounded-full bg-base-200/70 px-3.5 focus-within:border-primary md:w-64">
          <img
            src={searchIcon}
            alt=""
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 object-contain brightness-0 invert opacity-75"
          />
          <input
            type="search"
            placeholder="Search movies..."
            className="grow text-sm"
            value={searchMovie}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}