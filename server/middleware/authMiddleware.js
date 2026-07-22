const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

function extractToken(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  return token || null;
}

module.exports = function authenticate(req, res, next) {
  const token = extractToken(req);

  if (!token) {
    return res
      .status(401)
      .json({ error: "Authentication required. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.token = token;
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ error: "Authentication failed." });
  }
};
