// import { useState } from "react";
// import { movies } from "../data/showtimes";
// import type { GenreFilterValue } from "../components/GenreFilter";
// import MoviesHeader from "../components/MoviesHeader";
// import MovieCardList from "../components/MovieCardList";
// import Pagination from "../components/Pagination";

// const ITEMS_PER_PAGE = 6;

// export default function Movies() {
//   const [searchMovie, setSearchMovie] = useState("");
//   const [selectedGenre, setSelectedGenre] = useState<GenreFilterValue>("All");
//   const [currentPage, setCurrentPage] = useState(1);

//   const query = searchMovie.trim().toLowerCase();
//   const filteredMovies = movies.filter((movie) => {
//     const matchesSearch = movie.title.toLowerCase().includes(query);
//     const matchesGenre =
//       selectedGenre === "All" ||
//       movie.genre.toLowerCase() === selectedGenre.toLowerCase();

//     return matchesSearch && matchesGenre;
//   });

//   const totalPages = Math.ceil(filteredMovies.length / ITEMS_PER_PAGE);
//   const safeCurrentPage =
//     totalPages === 0 ? 1 : Math.min(currentPage, totalPages);

//   const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
//   const currentMovies = filteredMovies.slice(
//     startIndex,
//     startIndex + ITEMS_PER_PAGE,
//   );

//   const handleGenreChange = (genre: GenreFilterValue) => {
//     setSelectedGenre(genre);
//     setCurrentPage(1);
//   };

//   const handleSearchChange = (value: string) => {
//     setSearchMovie(value);
//     setCurrentPage(1);
//   };

//   const handleResetFilter = () => {
//     setSearchMovie("");
//     setSelectedGenre("All");
//     setCurrentPage(1);
//   };

//   return (
//     <section className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
//       <MoviesHeader
//         selectedGenre={selectedGenre}
//         onGenreChange={handleGenreChange}
//         searchMovie={searchMovie}
//         onSearchChange={handleSearchChange}
//       />

//       <MovieCardList
//         currentItems={currentMovies}
//         selectedGenre={selectedGenre}
//         onResetFilters={handleResetFilter}
//       />

//       <Pagination
//         currentPage={safeCurrentPage}
//         totalPages={totalPages}
//         onPageChange={setCurrentPage}
//       />
//     </section>
//   );
// }
