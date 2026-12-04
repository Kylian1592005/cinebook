import { useState } from "react";
import searchIcon from "../assets/search.png";
import { movies } from "../data/movies";
import MovieCard from "../components/MovieCard";
import GenreFilter, { type GenreFilterValue } from "../components/GenreFilter";

export default function Movies() {
  const [searchMovie, setSearchMovie] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<GenreFilterValue>("All");

  const query = searchMovie.trim().toLowerCase();
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(query);
    const matchesGenre =
      selectedGenre === "All" ||
      movie.genre.toLowerCase() === selectedGenre.toLowerCase();

    return matchesSearch && matchesGenre;
  });

  return (
    <section className="space-y-6 py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Find Your Next Movie
          </h2>
          <p className="mt-2 text-sm text-base-content/70 sm:text-base">
            Explore movies currently showing and coming soon.
          </p>
        </div>

        <label className="input input-bordered flex w-full items-center gap-2 sm:w-64">
          <img
            src={searchIcon}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 shrink-0 object-contain brightness-0 invert opacity-85"
          />
          <input
            type="search"
            placeholder="Search movies..."
            className="grow"
            value={searchMovie}
            onChange={(e) => setSearchMovie(e.target.value)}
          />
        </label>
      </div>

      <GenreFilter
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
      />

      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMovies.map((movie) => (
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
              onClick={() => {
                setSearchMovie("");
                setSelectedGenre("All");
              }}
              className="btn btn-primary btn-sm mt-3"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
