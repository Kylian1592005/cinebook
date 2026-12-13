import type { TMDBMovieResponse } from "../types/TMDBMovie"; // keep your existing response type import
import instance from "./api";

export async function getPopularMovies(): Promise<TMDBMovieResponse> {
  const response = await instance.get("/api/movies/popular");
  return response.data;
}

// export async function getUpcomingMovies(): Promise<TMDBMovieResponse> {
//   const response = await fetch(`${API_BASE_URL}/api/movies/upcoming`);

//   if (!response.ok) {
//     throw new Error("Failed to fetch upcoming movies");
//   }

//   return response.json();
// }
