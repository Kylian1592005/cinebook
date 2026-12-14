import type { Showtime } from "../types/ShowTime";

export const showtimes: Showtime[] = [
  // Fight Club (TMDB ID: 550)
  {
    movieId: 550,
    id: "550-st1",
    date: "2026-12-18",
    time: "1:30 PM",
    hall: "Hall 1",
    format: "2D",
    price: 10,
    bookedSeats: ["B4", "B5", "C3"],
  },
  {
    movieId: 550,
    id: "550-st2",
    date: "2026-12-18",
    time: "6:00 PM",
    hall: "IMAX Hall",
    format: "IMAX",
    price: 16,
    bookedSeats: ["D5", "D6", "E4"],
  },
  {
    movieId: 550,
    id: "550-st3",
    date: "2026-12-19",
    time: "8:15 PM",
    hall: "Hall 2",
    format: "3D",
    price: 13,
    bookedSeats: ["A1", "A2", "C6"],
  },

  // The Dark Knight (TMDB ID: 155)
  {
    movieId: 155,
    id: "155-st1",
    date: "2026-12-18",
    time: "12:15 PM",
    hall: "Hall 3",
    format: "2D",
    price: 9,
    bookedSeats: ["B2", "B3"],
  },
  {
    movieId: 155,
    id: "155-st2",
    date: "2026-12-19",
    time: "6:30 PM",
    hall: "Hall 1",
    format: "2D",
    price: 11,
    bookedSeats: ["D3", "D4", "E6"],
  },

  // Inception (TMDB ID: 27205)
  {
    movieId: 27205,
    id: "27205-st1",
    date: "2026-12-20",
    time: "3:00 PM",
    hall: "Hall 2",
    format: "2D",
    price: 10,
    bookedSeats: ["C1", "C2"],
  },
  {
    movieId: 27205,
    id: "27205-st2",
    date: "2026-12-20",
    time: "9:00 PM",
    hall: "Hall 3",
    format: "2D",
    price: 12,
    bookedSeats: ["E2", "E3", "E4"],
  },

  // Interstellar (TMDB ID: 157336)
  {
    movieId: 157336,
    id: "157336-st1",
    date: "2026-12-21",
    time: "7:15 PM",
    hall: "Hall 4",
    format: "2D",
    price: 11,
    bookedSeats: ["D1", "D2"],
  },
  {
    movieId: 157336,
    id: "157336-st2",
    date: "2026-12-22",
    time: "10:15 PM",
    hall: "Hall 4",
    format: "3D",
    price: 13,
    bookedSeats: ["C4", "C5", "E5"],
  },

  // The Matrix (TMDB ID: 603)
  {
    movieId: 603,
    id: "603-st1",
    date: "2026-12-23",
    time: "2:30 PM",
    hall: "Hall 1",
    format: "2D",
    price: 10,
    bookedSeats: ["A3", "A4"],
  },
  {
    movieId: 603,
    id: "603-st2",
    date: "2026-12-23",
    time: "5:45 PM",
    hall: "Hall 3",
    format: "2D",
    price: 11,
    bookedSeats: ["B5", "B6"],
  },
];
