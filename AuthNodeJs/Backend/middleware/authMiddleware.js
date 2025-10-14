import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.cookies.token; // token stored in cookie

  if (!token) {
    return res.status(401).json({ msg: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach decoded user info
    next(); // continue to next middleware/route
  } catch (err) {
    return res.status(401).json({ msg: "Invalid or expired token." });
  }
};
