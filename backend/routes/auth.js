import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = express.Router();

const SECRET = process.env.JWT_SECRET || "dev_secret";

// 模擬一個使用者資料（不需要資料庫）
const mockUser = {
  id: 1,
  username: "demo",
  passwordHash: bcrypt.hashSync("demo123", 10), // 密碼：demo123
};

// 登入（POST /auth/login）
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (username !== mockUser.username) {
    return res.status(401).json({ message: "Invalid username" });
  }

  const valid = await bcrypt.compare(password, mockUser.passwordHash);
  if (!valid) {
    return res.status(401).json({ message: "Invalid password" });
  }

  // 生成 JWT
  const token = jwt.sign({ userId: mockUser.id }, SECRET, { expiresIn: "1h" });

  res.json({ token, user: { id: mockUser.id, username: mockUser.username } });
});

// 驗證登入狀態（GET /auth/profile）
router.get("/profile", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Missing token" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    res.json({ user: { id: decoded.userId, username: mockUser.username } });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
});

export default router;
