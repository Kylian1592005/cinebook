import type { Showtime } from "@project/shared";
import { showtimes } from "../data/showtimes";

const SHOWTIMES_STORAGE_KEY = "cinebook-showtimes";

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

export function generateShowtimes(movieIds: number[]): Showtime[] {
  const showtimeTemplates = [
    {
      date: "2026-12-18",
      time: "10:00 AM",
      hall: "Hall 2",
      format: "3D",
      price: 13,
    },
    {
      date: "2026-12-18",
      time: "1:30 PM",
      hall: "Hall 1",
      format: "2D",
      price: 10,
    },
    {
      date: "2026-12-18",
      time: "6:00 PM",
      hall: "IMAX Hall",
      format: "IMAX",
      price: 16,
    },
  ] as const;

  return movieIds.flatMap((movieId) =>
    showtimeTemplates.map((template, index) => ({
      ...template,
      movieId,
      id: `${movieId}-st${index + 1}`,
      bookedSeats: [],
    })),
  );
}

export function initializeShowtimes(movieIds: number[]): Showtime[] {
  const currentShowtimes = getAllShowtimes();
  const existingMovieIds = new Set(currentShowtimes.map((s) => s.movieId));

  const missingMovieIds = movieIds.filter(
    (movieId) => !existingMovieIds.has(movieId),
  );

  if (missingMovieIds.length > 0) {
    const newShowtimes = generateShowtimes(missingMovieIds);
    const updatedShowtimes = [...currentShowtimes, ...newShowtimes];

    localStorage.setItem(
      SHOWTIMES_STORAGE_KEY,
      JSON.stringify(updatedShowtimes),
    );
    return updatedShowtimes;
  }

  return currentShowtimes;
}
