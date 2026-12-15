import type { GenreFilterValue } from "../types/TMDBMovieGenre";

type GenreFilterProps = {
  selectedGenre: GenreFilterValue;
  onGenreChange: (value: GenreFilterValue) => void;
};

const GENRES: readonly GenreFilterValue[] = [
  "All",
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Drama",
  "History",
  "Horror",
  "Thriller",
];

export default function GenreFilter({
  selectedGenre,
  onGenreChange,
}: GenreFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {GENRES.map((genre) => {
        const isActive = selectedGenre === genre;
        return (
          <button
            key={genre}
            type="button"
            onClick={() => onGenreChange(genre)}
            className={`btn btn-sm rounded-full transition-all ${
              isActive
                ? "btn-primary"
                : "btn-ghost border border-base-300 bg-base-100 text-base-content/80 hover:border-primary/40 hover:text-primary"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
