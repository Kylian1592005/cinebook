import type { TMDBMovieResponse } from "../types/TMDBMovie"; // keep your existing response type import

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function getPopularMovies(): Promise<TMDBMovieResponse> {
  const response = await fetch(`${API_BASE_URL}/api/movies/popular`);

  if (!response.ok) {
    throw new Error("Failed to fetch popular movies");
  }

  return response.json();
}

export async function getUpcomingMovies(): Promise<TMDBMovieResponse> {
  const response = await fetch(`${API_BASE_URL}/api/movies/upcoming`);

  if (!response.ok) {
    throw new Error("Failed to fetch upcoming movies");
  }

  return response.json();
}
