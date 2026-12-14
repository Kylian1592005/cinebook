import { showtimes } from "../data/showtimes";
import type { Booking } from "../types/Booking";
import type { Showtime } from "../types/ShowTime";

const STORAGE_KEY = "cinebook-bookings";
const SHOWTIMES_STORAGE_KEY = "cinebook-showtimes";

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
    throw error;
  }
}

export function removeBooking(id: string): Booking[] {
  const existingBookings = getBookings();
  const updatedBookings = existingBookings.filter(
    (booking) => booking.id !== id,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
  return updatedBookings;
}

export function getAllShowtimes(): Showtime[] {
  try {
    const raw = localStorage.getItem(SHOWTIMES_STORAGE_KEY);

    if (raw) {
      return JSON.parse(raw) as Showtime[];
    }
  } catch (error) {
    console.error("Failed to retrieve showtimes from localStorage:", error);
  }

  return showtimes;
}

export function getShowtimes(movieId: number): Showtime[] {
  return getAllShowtimes().filter((showtime) => showtime.movieId === movieId);
}

export function updateBookedSeats(
  movieId: number,
  showtimeId: string,
  newSeats: string[],
): string[] {
  const existingShowtimes = getAllShowtimes();

  const targetShowtime = existingShowtimes.find(
    (showtime) => showtime.movieId === movieId && showtime.id === showtimeId,
  );

  if (!targetShowtime) {
    throw new Error(`Showtime not found: ${showtimeId}`);
  }

  const currentBookedSeats = targetShowtime.bookedSeats ?? [];

  const hasConflict = newSeats.some((seat) =>
    currentBookedSeats.includes(seat),
  );

  if (hasConflict) {
    throw new Error("Some selected seats are already booked.");
  }

  const updatedSeats = [...new Set([...currentBookedSeats, ...newSeats])];

  const updatedShowtimes = existingShowtimes.map((showtime) =>
    showtime.movieId === movieId && showtime.id === showtimeId
      ? { ...showtime, bookedSeats: updatedSeats }
      : showtime,
  );

  try {
    localStorage.setItem(
      SHOWTIMES_STORAGE_KEY,
      JSON.stringify(updatedShowtimes),
    );
  } catch (error) {
    console.error("Failed to update booked seats in localStorage:", error);
    throw error;
  }

  return updatedSeats;
}
