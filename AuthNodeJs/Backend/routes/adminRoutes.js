import express from "express";
import { getDashboard } from "../controllers/adminController.js";

const router = express.Router();

// ✅ Automatically protected by verifyToken + authorizeRole("admin")
router.get("/dashboard", getDashboard);

export default router;
