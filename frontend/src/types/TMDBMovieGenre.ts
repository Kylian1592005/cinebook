import type { TMDBMovieGenre } from "@project/shared";

export type { TMDBMovieGenre } from "@project/shared";

export const TMDB_GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 18, name: "Drama" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10749, name: "Romance" },
  { id: 53, name: "Thriller" },
] as const satisfies readonly TMDBMovieGenre[];

export type GenreFilterValue =
  | "All"
  | "Action"
  | "Adventure"
  | "Animation"
  | "Comedy"
  | "Crime"
  | "Drama"
  | "History"
  | "Horror"
  | "Thriller";

export const GENRE_ID_MAP = new Map<string, number>(
  TMDB_GENRES.map((genre) => [genre.name.toLowerCase(), genre.id])
);
