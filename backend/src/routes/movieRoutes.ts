import { Router } from "express";
import {
  getAllMovies,
  getMovieDetails,
  getPopularMovies,
  getUpcomingMovies,
  searchMovies,
} from "../services/tmdbService.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const pageParam = req.query.page;
    const genreParam = req.query.with_genres;

    const page = pageParam !== undefined ? Number(pageParam) : 1;
    if (!Number.isInteger(page) || page < 1) {
      res.status(400).json({
        error: "Invalid page parameter. Page must be a positive integer.",
      });
      return;
    }

    const genreId =
      genreParam !== undefined && genreParam !== ""
        ? Number(genreParam)
        : undefined;

    if (genreId !== undefined && (!Number.isInteger(genreId) || genreId < 1)) {
      res.status(400).json({
        error:
          "Invalid with_genres parameter. Genre ID must be a positive integer.",
      });
      return;
    }

    const movies = await getAllMovies(page, genreId);
    res.status(200).json(movies);
  } catch (error: unknown) {
    console.log("Failed to fetch all movies:", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    res.status(500).json({
      error: "Failed to fetch all movies",
      details: message,
    });
  }
});

router.get("/popular", async (req, res) => {
  try {
    const movies = await getPopularMovies();
    res.status(200).json(movies);
  } catch (error: unknown) {
    console.error("Failed to fetch popular movies:", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    res.status(500).json({
      error: "Failed to fetch popular movies",
      details: message,
    });
  }
});

router.get("/upcoming", async (req, res) => {
  try {
    const movies = await getUpcomingMovies();
    res.status(200).json(movies);
  } catch (error: unknown) {
    console.error("Failed to fetch upcoming movies:", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    res.status(500).json({
      error: "Failed to fetch upcoming movies",
      details: message,
    });
  }
});

router.get("/:movieId", async (req, res) => {
  const movieId = Number(req.params.movieId);
  if (!Number.isInteger(movieId) || movieId <= 0) {
    return res.status(400).json({
      error: "Invalid movie ID",
      details: "Movie ID must be a valid positive number",
    });
  }
  try {
    const movies = await getMovieDetails(movieId);
    res.status(200).json(movies);
  } catch (error: unknown) {
    console.error("Failed to fetch movie details:", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    res.status(500).json({
      error: "Failed to fetch movies details",
      details: message,
    });
  }
});

router.get("/search", async (req, res) => {
  try {
    const query = req.query.query;

    if (typeof query !== "string" || !query.trim()) {
      res.status(400).json({ error: "Search query parameter is required" });
      return;
    }

    const movies = await searchMovies(query.trim());
    res.status(200).json(movies);
  } catch (error: unknown) {
    console.error("Failed to search movies:", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    res.status(500).json({
      error: "Failed to search movies",
      details: message,
    });
  }
});

export default router;
