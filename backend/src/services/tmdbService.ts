import instance from "../config/tmb.js";
import type { TMDBMovieDetails, TMDBMovieResponse } from "../types/TMDBMovie.js";

export async function getAllMovies(
  page: number = 1, genreId?: number
): Promise<TMDBMovieResponse> {
  const response = await instance.get("/discover/movie", {
    params: {
      page,
      with_genres: genreId
    },
  });
  return response.data;
}

export async function getPopularMovies(): Promise<TMDBMovieResponse> {
  const response = await instance.get("/movie/popular");
  return response.data;
}

export async function getUpcomingMovies(): Promise<TMDBMovieResponse> {
  const response = await instance.get("/movie/upcoming");
  return response.data;
}

export async function getMovieDetails(movieId: number): Promise<TMDBMovieDetails> {
  const response = await instance.get(`/movie/${movieId}`);
  return response.data;
}

export async function searchMovies(query: string) {
  const params = new URLSearchParams({
    query,
    language: "en-US",
    page: "1",
  });

  const url = `https://api.themoviedb.org/3/search/movie?${params}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error(
      `TMDB API error: ${response.status} ${response.statusText}`,
    );
  }

  return await response.json();
}
