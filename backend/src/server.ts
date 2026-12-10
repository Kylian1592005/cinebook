import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("CineBook Backend is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "CineBook API is running",
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

console.log(
  "TMDB token loaded:",
  Boolean(process.env.TMDB_ACCESS_TOKEN),
);