import type { Movie } from "../types/Movie";

export const movies: Movie[] = [
  {
    id: 1,
    title: "Spider-Man: Beyond the Horizon",
    poster:
      "https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp",
    releaseDate: "2026-11-14",
    rating: 8.7,
    genre: "Action",
    description:
      "When a dimensional rift fractures New York's skyline, Peter Parker must team up with an unexpected ally from a parallel timeline to stop a threat unraveling reality itself.",
    showtimes: [
      {
        id: "1-st1",
        date: "2026-12-07",
        time: "1:30 PM",
        hall: "Hall 1",
        format: "2D",
        price: 10,
        bookedSeats: ["B4", "B5", "C3"],
      },
      {
        id: "1-st2",
        date: "2026-12-07",
        time: "4:45 PM",
        hall: "IMAX Hall",
        format: "IMAX",
        price: 16,
        bookedSeats: ["D5", "D6", "E4", "E5"],
      },
      {
        id: "1-st3",
        date: "2026-12-07",
        time: "8:15 PM",
        hall: "Hall 2",
        format: "3D",
        price: 13,
        bookedSeats: ["A1", "A2", "C6"],
      },
    ],
  },
  {
    id: 2,
    title: "Sunday Brunch Chaos",
    poster:
      "https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp",
    releaseDate: "2026-08-21",
    rating: 7.9,
    genre: "Comedy",
    description:
      "An estranged family gathers for a simple anniversary brunch, only for a string of mistaken deliveries, buried secrets, and an overly ambitious chef to turn the morning into hilarious disaster.",
    showtimes: [
      {
        id: "2-st1",
        date: "2026-12-07",
        time: "12:15 PM",
        hall: "Hall 3",
        format: "2D",
        price: 9,
        bookedSeats: ["B2", "B3"],
      },
      {
        id: "2-st2",
        date: "2026-12-07",
        time: "6:30 PM",
        hall: "Hall 1",
        format: "2D",
        price: 11,
        bookedSeats: ["D3", "D4", "E6"],
      },
    ],
  },
  {
    id: 3,
    title: "Midnight in Tokyo",
    poster:
      "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
    releaseDate: "2026-10-02",
    rating: 8.3,
    genre: "Drama",
    description:
      "Over the course of a single sleepless night in Shinjuku, a burned-out jazz pianist and a young runaway form an unlikely bond while confronting the choices that brought them there.",
    showtimes: [
      {
        id: "3-st1",
        date: "2026-12-07",
        time: "3:00 PM",
        hall: "Hall 2",
        format: "2D",
        price: 10,
        bookedSeats: ["C1", "C2"],
      },
      {
        id: "3-st2",
        date: "2026-12-07",
        time: "9:00 PM",
        hall: "Hall 3",
        format: "2D",
        price: 12,
        bookedSeats: ["E2", "E3", "E4"],
      },
    ],
  },
  {
    id: 4,
    title: "The Whispering Ward",
    poster:
      "https://img.daisyui.com/images/stock/photo-1534447677768-be436bb09401.webp",
    releaseDate: "2026-10-30",
    rating: 8.1,
    genre: "Horror",
    description:
      "A night-shift nurse at a remote coastal sanatorium uncovers a sealed basement wing where the voices echoing through the vents belong to patients who vanished decades ago.",
    showtimes: [
      {
        id: "4-st1",
        date: "2026-12-07",
        time: "7:15 PM",
        hall: "Hall 4",
        format: "2D",
        price: 11,
        bookedSeats: ["D1", "D2"],
      },
      {
        id: "4-st2",
        date: "2026-12-07",
        time: "10:15 PM",
        hall: "Hall 4",
        format: "3D",
        price: 13,
        bookedSeats: ["C4", "C5", "E5"],
      },
    ],
  },
  {
    id: 5,
    title: "Letters After Rain",
    poster:
      "https://img.daisyui.com/images/stock/photo-1478720568477-152d9b164e26.webp",
    releaseDate: "2026-09-18",
    rating: 8.5,
    genre: "Romance",
    description:
      "While restoring a storm-damaged bookshop in a quiet seaside town, an archivist discovers a box of unsent love letters that lead her to the grandson of their original author.",
    showtimes: [
      {
        id: "5-st1",
        date: "2026-12-07",
        time: "2:30 PM",
        hall: "Hall 1",
        format: "2D",
        price: 10,
        bookedSeats: ["A3", "A4"],
      },
      {
        id: "5-st2",
        date: "2026-12-07",
        time: "5:45 PM",
        hall: "Hall 3",
        format: "2D",
        price: 11,
        bookedSeats: ["B5", "B6"],
      },
    ],
  },
  {
    id: 101,
    title: "Crimson Tide Rising",
    poster:
      "https://img.daisyui.com/images/stock/photo-1534447677768-be436bb09401.webp",
    releaseDate: "2026-12-18",
    rating: 8.4,
    genre: "Action",
    description:
      "Cut off from command beneath the Arctic ice, a submarine crew must outmaneuver a rogue naval task force to prevent an unauthorized missile launch.",
    showtimes: [
      {
        id: "101-st1",
        date: "2026-12-18",
        time: "4:00 PM",
        hall: "IMAX Hall",
        format: "IMAX",
        price: 16,
        bookedSeats: ["D4", "D5"],
      },
      {
        id: "101-st2",
        date: "2026-12-18",
        time: "8:00 PM",
        hall: "Hall 1",
        format: "3D",
        price: 13,
        bookedSeats: [],
      },
    ],
  },
  {
    id: 102,
    title: "Neon Requiem",
    poster:
      "https://img.daisyui.com/images/stock/photo-1518709268805-4e9042af9f23.webp",
    releaseDate: "2026-12-26",
    rating: 8.6,
    genre: "Drama",
    description:
      "In a rain-slicked metropolis of 2084, a retired memory-investigator takes one final case that forces him to question whether his own past was fabricated.",
    showtimes: [
      {
        id: "102-st1",
        date: "2026-12-26",
        time: "6:15 PM",
        hall: "Hall 2",
        format: "2D",
        price: 12,
        bookedSeats: ["C3"],
      },
    ],
  },
  {
    id: 103,
    title: "Glass Harbor",
    poster:
      "https://img.daisyui.com/images/stock/photo-1478720568477-152d9b164e26.webp",
    releaseDate: "2027-01-08",
    rating: 8.2,
    genre: "Romance",
    description:
      "Two rival architects competing to redesign a historic waterfront pier find their professional rivalry complicated by an undeniable connection.",
    showtimes: [
      {
        id: "103-st1",
        date: "2027-01-08",
        time: "5:00 PM",
        hall: "Hall 3",
        format: "2D",
        price: 11,
        bookedSeats: [],
      },
    ],
  },
];

export const upcomingMovies: Movie[] = movies.filter((movie) => movie.id >= 101);