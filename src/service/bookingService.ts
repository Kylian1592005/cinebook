import { movies } from "../data/movies";
import type { Booking } from "../types/Booking";
import type { Movie } from "../types/Movie";

const STORAGE_KEY = "cinebook-bookings";
const MOVIES_STORAGE_KEY = "cinebook-movies";

export function getBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch (error) {
    console.error("Failed to retrieve bookings from localStorage:", error);
    return [];
  }
}

export function addBooking(booking: Booking): Booking[] {
  const existingBookings = getBookings();
  const updatedBookings = [...existingBookings, booking];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
    return updatedBookings;
  } catch (error) {
    console.error("Failed to save booking to localStorage:", error);
    return existingBookings;
  }
}

export function removeBooking(id: string) {
  const existingBookings = getBookings();

  const updatedBookings = existingBookings.filter(
    (booking) => booking.id !== id,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
  return updatedBookings;
}

export function getMovies(): Movie[] {
  try {
    const raw = localStorage.getItem(MOVIES_STORAGE_KEY);

    if (raw) {
      return JSON.parse(raw) as Movie[];
    }
  } catch (error) {
    console.error("Failed to read movies from localStorage:", error);
  }

  return movies;
}

export function updateBookedSeats(
  movieId: string,
  showtimeId: string,
  newSeats: string[],
): string[] {
  const existingMovies = getMovies();

  const targetMovie = existingMovies.find(
    (movie) => String(movie.id) === String(movieId),
  );
  if (!targetMovie) {
    throw new Error(`Movie not found for id: ${movieId}`);
  }

  const targetShowtime = targetMovie.showtimes.find(
    (showtime) => String(showtime.id) === String(showtimeId),
  );
  if (!targetShowtime) {
    throw new Error(
      `Showtime not found for id: ${showtimeId} in movie: ${movieId}`,
    );
  }

  const currentBookedSeats = targetShowtime.bookedSeats ?? [];
  const hasConflict = newSeats.some((seat) => currentBookedSeats.includes(seat));
  if (hasConflict) {
    throw new Error("Some selected seats are already booked.");
  }

  const updatedSeats = [...new Set([...currentBookedSeats, ...newSeats])];

  const updatedMovies = existingMovies.map((movie) => {
    if (String(movie.id) !== movieId) {
      return movie;
    }

    return {
      ...movie,
      showtimes: movie.showtimes.map((showtime) =>
        String(showtime.id) === String(showtimeId)
          ? { ...showtime, bookedSeats: updatedSeats }
          : showtime,
      ),
    };
  });

  try {
    localStorage.setItem(MOVIES_STORAGE_KEY, JSON.stringify(updatedMovies));
  } catch (error) {
    console.error("Failed to update booked seats in localStorage:", error);
    throw error;
  }

  return updatedSeats;
}
