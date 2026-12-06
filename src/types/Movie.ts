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

export interface ShowTime {
  id: string;
  date: string;
  time: string;
  hall: string;
  format: "2D" | "3D" | "IMAX";
  price: number;
  bookedSeats: string[];
}
