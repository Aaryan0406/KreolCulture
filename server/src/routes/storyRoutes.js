import { Router } from "express";
import { stories } from "../data/stories.js";

const router = Router();

// GET /api/stories — public story feed
router.get("/", (_req, res) => {
  res.json({ success: true, count: stories.length, data: stories });
});

// GET /api/stories/:slug — public story detail
router.get("/:slug", (req, res) => {
  const story = stories.find((item) => item.slug === req.params.slug);

  if (!story) {
    return res.status(404).json({
      success: false,
      message: "Story not found"
    });
  }

  return res.json({ success: true, data: story });
});

export default router;
