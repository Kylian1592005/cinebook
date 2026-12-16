import instance from "../config/tmb.js";
import type {
  TMDBMovieDetails,
  TMDBMovieResponse,
} from "../types/TMDBMovie.js";

export async function getAllMovies(
  page: number = 1,
  genreId?: number,
): Promise<TMDBMovieResponse> {
  const response = await instance.get("/discover/movie", {
    params: {
      page,
      with_genres: genreId,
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

export async function getMovieDetails(
  movieId: number,
): Promise<TMDBMovieDetails> {
  const response = await instance.get(`/movie/${movieId}`);
  return response.data;
}

export async function searchMovies(
  query: string,
  page: number = 1,
  genreId?: number,
): Promise<TMDBMovieResponse> {
  const response = await instance.get<TMDBMovieResponse>("/search/movie", {
    params: {
      query,
      page,
    },
  });

  if (genreId !== undefined) {
    return {
      ...response.data,
      results: response.data.results.filter((movie) =>
        movie.genre_ids.includes(genreId),
      ),
    };
  }

  return response.data;
}
