import type { ShowTime } from "./ShowTime";

export type Genre = "Action" | "Comedy" | "Drama" | "Horror" | "Romance";

export interface Movie {
  id: number;
  title: string;
  poster: string;
  releaseDate: string;
  rating: number;
  genre: Genre;
  description: string;
  showtimes: ShowTime[];
}
