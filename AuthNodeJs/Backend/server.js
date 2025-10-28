import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { initDB } from "./config/intdb.js";
import { verifyToken } from "./middleware/authMiddleware.js";
import { authorizeRole } from "./middleware/authorizeRole.js";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static("uploads"));


// Public routes
app.use("/api/auth", authRoutes);

app.use("/upload", uploadRoutes);

// Protected admin routes (auto-checks token + role)
app.use("/api/admin", verifyToken, authorizeRole("admin"), adminRoutes);

// Verify token route (for frontend auth check)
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
    process.exit(1);
  });
