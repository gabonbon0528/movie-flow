import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();
const SECRET = process.env.JWT_SECRET || "dev_secret";

// 模擬使用者收藏
let favorites = [];

function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Missing token" });
  try {
    const decoded = jwt.verify(token, SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// 取得收藏清單
router.get("/", verifyToken, (req, res) => {
  const userFavs = favorites.filter((f) => f.userId === req.userId);
  res.json(userFavs);
});

// 新增收藏
router.post("/", verifyToken, (req, res) => {
  const { movieId, title } = req.body;
  const fav = { userId: req.userId, movieId, title };
  favorites.push(fav);
  res.status(201).json(fav);
});

// 移除收藏
router.delete("/:movieId", verifyToken, (req, res) => {
  const movieId = Number(req.params.movieId);
  favorites = favorites.filter(
    (f) => !(f.userId === req.userId && f.movieId === movieId)
  );
  res.json({ success: true });
});

export default router;
