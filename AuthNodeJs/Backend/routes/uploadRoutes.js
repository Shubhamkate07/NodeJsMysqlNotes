import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import pool from "../config/db.js"; // ✅ add this
import { getAllImages, uploadProfile } from "../controllers/uploadController.js";

const router = express.Router();

// 📁 Ensure uploads folder exists
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// 🧠 Configure Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(
      file.originalname
    )}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// ✅ Upload route
router.post("/", upload.single("profile"), uploadProfile);

// ✅ Fetch all images route
router.get("/images", getAllImages);

export default router;
