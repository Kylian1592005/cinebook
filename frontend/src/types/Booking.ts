import type { Movie } from "./Movie";
import type { ShowTime } from "./ShowTime";

export interface Booking {
  id: string;
  movie: Movie;
  showtime: ShowTime;
  seats: string[];
  totalPrice: number;
  bookingDate: string;
}
