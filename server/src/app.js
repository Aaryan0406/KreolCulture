import express from "express";
import cors from "cors";
import healthRoutes from "./routes/healthRoutes.js";
import storyRoutes from "./routes/storyRoutes.js";

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/stories", storyRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

export default app;
