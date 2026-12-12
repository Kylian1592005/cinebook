import { Router } from "express";
import { getPopularMovies, getUpcomingMovies, searchMovies } from "../services/tmdbService.js";

const router = Router();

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
