import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import authRouter from "./routes/auth.js";
import moviesRouter from "./routes/movies.js";
// import favoritesRouter from "./routes/favorites.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// app.use("/api/login", authRouter);
app.use("/api/movies", moviesRouter);
// app.use("/api/favorites", favoritesRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
