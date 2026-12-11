import express from "express";
import cors from "cors";
import "dotenv/config";
import movieRouters from "./routes/movieRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 5000;

app.use("/api/movies", movieRouters);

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
