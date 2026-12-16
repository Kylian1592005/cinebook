import type { TMDBMovieResponse } from "../types/TMDBMovie"; // keep your existing response type import
import type { TMDBMovieDetails } from "../types/TMDBMovieDetails";
import instance from "./api";

export async function getAllMovies(
  page: number = 1,
  genreId?: number,
): Promise<TMDBMovieResponse> {
  const response = await instance.get("/movies", {
    params: {
      page,
      with_genres: genreId,
    },
  });
  return response.data;
}

export async function getPopularMovies(): Promise<TMDBMovieResponse> {
  const response = await instance.get("/movies/popular");
  return response.data;
}

export async function getUpcomingMovies(): Promise<TMDBMovieResponse> {
  const response = await instance.get("/movies/upcoming");
  return response.data;
}

export async function getMovieDetails(
  movieId: number,
): Promise<TMDBMovieDetails> {
  const response = await instance.get(`/movies/${movieId}`);
  return response.data;
}

export async function searchMovies(
  query: string,
  page: number = 1,
): Promise<TMDBMovieResponse> {
  const response = await instance.get("/movies/search", {
    params: {
      query,
      page,
    },
  });

  return response.data;
}
