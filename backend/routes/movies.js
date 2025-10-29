import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

const BASE_URL = "https://api.themoviedb.org/3";
const API_ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN; // TMDB v4 access token (Bearer)

const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_ACCESS_TOKEN}`,
  },
});

// 熱門電影
router.get("/popular", async (req, res) => {
  const page = req.query.page || 1;

  try {
    const { data } = await axiosClient.get(`/movie/popular`, {
      params: {
        page,
        language: req.query.language || "zh-TW",
        include_adult: false,
      },
    });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch popular movies" });
  }
});

// 搜尋電影
router.get("/search", async (req, res) => {
  const query = req.query.query;
  const page = req.query.page || 1;

  if (!query) return res.status(400).json({ error: "Missing query parameter" });

  try {
    // TODO: check the right path
    const { data } = await axiosClient.get(`/search/movie`, {
      params: { query, page },
    });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to search movies" });
  }
});

export default router;
