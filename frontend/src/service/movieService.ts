import type { TMDBMovieResponse } from "../types/TMDBMovie"; // keep your existing response type import
import instance from "./api";

export async function getPopularMovies(): Promise<TMDBMovieResponse> {
  const response = await instance.get("/api/movies/popular");
  return response.data;
}

export async function getUpcomingMovies(): Promise<TMDBMovieResponse> {
 const response = await instance.get("/api/movies/upcoming");
  return response.data;
}

