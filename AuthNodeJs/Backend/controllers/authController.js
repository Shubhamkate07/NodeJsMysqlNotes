import pool from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // check existing user
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length > 0) return res.status(400).json({ msg: "User already exists" });

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)", [
      username,
      email,
      hashedPassword,
    ]);

    res.json({ msg: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) return res.status(400).json({ msg: "User not found" });

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user.id,  role: user.role, }, process.env.JWT_SECRET, { expiresIn: "1h" });

    // Set token as HTTP-only cookie
    res.cookie("token", token, {
  httpOnly: true,
  secure: false, // set true only if using HTTPS
  sameSite: "lax", // allow cross-site on same domain/ports
  maxAge: 5 * 60 * 1000
});


    res.json({ msg: "Login successful" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


export const logout= async(req,res)=>{
 res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });
  res.json({ msg: "Logged out successfully" });
}