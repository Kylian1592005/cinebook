export interface TMDBMovie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  overview: string;
}

export interface TMDBMovieResponse {
  page: number;
  results: TMDBMovie[];
  total_pages: number;
  total_results: number;
}

export interface TMDBMovieGenre {
  id: number;
  name: string;
}

export interface TMDBMovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  runtime: number | null;
  genres: TMDBMovieGenre[];
  tagline: string;
  status: string;
}

export interface Showtime {
  movieId: number;
  id: string;
  date: string;
  time: string;
  hall: string;
  format: "2D" | "3D" | "IMAX";
  price: number;
  bookedSeats: string[];
}

export interface Booking {
  id: string;
  movie: TMDBMovieDetails;
  showtime: Showtime;
  seats: string[];
  totalPrice: number;
  bookingDate: string;
}
