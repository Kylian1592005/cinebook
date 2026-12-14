import type { Showtime } from "./ShowTime";
import type { TMDBMovieDetails } from "./TMDBMovieDetails";

export interface Booking {
  id: string;
  movie: TMDBMovieDetails;
  showtime: Showtime;
  seats: string[];
  totalPrice: number;
  bookingDate: string;
}
