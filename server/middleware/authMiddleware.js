import jwt from "jsonwebtoken";

export function protect(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Authentication required. Please log in." });
  }

  try {
    const token = header.slice(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    return res
      .status(401)
      .json({ message: "Invalid or expired token. Please log in again." });
  }
}
