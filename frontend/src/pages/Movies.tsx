import { useEffect, useState } from "react";
import MoviesHeader from "../components/MoviesHeader";
import MovieCardList from "../components/MovieCardList";
import Pagination from "../components/Pagination";
import { useQuery } from "@tanstack/react-query";
import { getAllMovies, searchMovies } from "../service/movieService";
import { GENRE_ID_MAP, type GenreFilterValue } from "../types/TMDBMovieGenre";
import MovieGridSkeleton from "../components/MovieGridSkeleton";
import { initializeShowtimes } from "../service/showtimeService";

export default function Movies() {
  const [searchMovie, setSearchMovie] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<GenreFilterValue>("All");
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: movies,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["movies", currentPage, selectedGenre, searchMovie],
    queryFn: () =>
      searchMovie
        ? searchMovies(query, currentPage)
        : getAllMovies(currentPage, selectedGenreId),
  });

   useEffect(() => {
    if(!movies) {
      return;
    }
    if(movies.results.length === 0) {
      return;
    }
    const movieIds = movies.results.map((movie) => movie.id);
    initializeShowtimes(movieIds);

  }, [movies])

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
        <MovieGridSkeleton />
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
