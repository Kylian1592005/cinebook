import type { Genre } from "../types/Movie";

export type GenreFilterValue = "All" | Genre;

type GenreFilterProps = {
  selectedGenre: GenreFilterValue;
  setSelectedGenre: (value: GenreFilterValue) => void;
};

const GENRES: readonly GenreFilterValue[] = [
  "All",
  "Action",
  "Comedy",
  "Drama",
  "Horror",
  "Romance",
];

export default function GenreFilter({
  selectedGenre,
  setSelectedGenre,
}: GenreFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {GENRES.map((genre) => {
        const isActive = selectedGenre === genre;
        return (
          <button
            key={genre}
            type="button"
            onClick={() => setSelectedGenre(genre)}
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
