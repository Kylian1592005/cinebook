import { useState } from "react";
import MoviesHeader from "../components/MoviesHeader";
import MovieCardList from "../components/MovieCardList";
import Pagination from "../components/Pagination";
import { useQuery } from "@tanstack/react-query";
import { getAllMovies } from "../service/movieService";
import { GENRE_ID_MAP, type GenreFilterValue } from "../types/TMDBMovieGenre";

function MovieSectionSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="card border border-base-300 bg-base-100 shadow-sm"
        >
          <div className="skeleton h-64 w-full rounded-b-none" />
          <div className="card-body gap-3 p-4">
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-8 w-24 self-end" />
          </div>
        </div>
      ))}
    </div>
  );
}


export default function Movies() {
  const [searchMovie, setSearchMovie] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<GenreFilterValue>("All");
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: movies,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["movies", currentPage],
    queryFn: () => getAllMovies(currentPage),
  });

  const query = searchMovie.trim().toLowerCase();
  const selectedGenreId = GENRE_ID_MAP.get(selectedGenre.toLowerCase());

  const filteredMovies = (movies?.results ?? []).filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(query);
    const matchesGenre =
      selectedGenre === "All" ||
      (selectedGenreId !== undefined &&
        movie.genre_ids.includes(selectedGenreId));

    return matchesSearch && matchesGenre;
  });

  // TMDB caps discover/movie pagination at 500 pages
  const totalPages = Math.min(movies?.total_pages ?? 0, 100);
  const safeCurrentPage =
    totalPages === 0 ? 1 : Math.min(currentPage, totalPages);

  const handleGenreChange = (genre: GenreFilterValue) => {
    setSelectedGenre(genre);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchMovie(value);
    setCurrentPage(1);
  };

  const handleResetFilter = () => {
    setSearchMovie("");
    setSelectedGenre("All");
    setCurrentPage(1);
  };

  if (isError) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="text-red-600">Failed to load movies. Please try again.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <MoviesHeader
        selectedGenre={selectedGenre}
        onGenreChange={handleGenreChange}
        searchMovie={searchMovie}
        onSearchChange={handleSearchChange}
      />

      {isLoading ? (
        <MovieSectionSkeleton />
      ) : (
        <MovieCardList
          currentItems={filteredMovies}
          selectedGenre={selectedGenre}
          onResetFilters={handleResetFilter}
        />
      )}

      <Pagination
        currentPage={safeCurrentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </section>
  );
}
