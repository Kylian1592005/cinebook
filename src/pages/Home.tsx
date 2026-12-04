import { Link } from "react-router";
import HeroSection from "../components/HeroSection";
import MovieCard from "../components/MovieCard";
import { movies, upcomingMovies } from "../data/movies";

export default function Home() {
  return (
    <div className="space-y-10">
      <HeroSection />

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Now Showing</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {movies.slice(0, 3).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">Coming Soon</h2>
          <Link to="/movies" className="btn btn-outline btn-primary btn-sm">
            View All Movies
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {upcomingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}
