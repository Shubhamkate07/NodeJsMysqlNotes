import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import { initDB } from "./config/intdb.js";  // <-- your init function
import cookieParser from "cookie-parser";
import { verifyToken } from "./middleware/authMiddleware.js"; // ✅ import middleware


dotenv.config();
const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.get("/api/verifyToken", verifyToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

const PORT = process.env.PORT || 5000;

initDB()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ Failed to initialize DB:", err.message);
    process.exit(1); // exit so you notice DB is not ready
  });
