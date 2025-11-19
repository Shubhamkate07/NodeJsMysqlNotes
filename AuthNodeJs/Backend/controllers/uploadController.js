// Backend/controllers/uploadController.js
import pool from "../config/db.js";

export const uploadProfile = async (req, res) => {
  try {
    const { user_id } = req.body;

    console.log(req.body);
    

    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    if (!user_id) return res.status(400).json({ message: "User ID is required" });

    const imagePath = `uploads/${req.file.filename}`;
    console.log(req.file.filename);
    console.log(req.file);
    
    

    // Insert record into user_images table
    await pool.query(
      "INSERT INTO user_images (user_id, image_path) VALUES (?, ?)",
      [user_id, imagePath]
    );

    res.json({
      message: "Profile photo uploaded successfully",
      imagePath,
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "File upload failed", error: err.message });
  }
};


export const getAllImages = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM user_images");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching images:", err);
    res.status(500).json({ message: "Failed to fetch images" });
  }
};