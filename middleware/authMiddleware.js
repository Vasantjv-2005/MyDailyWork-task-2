const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  console.log('Auth middleware called');
  console.log('Auth header:', authHeader ? 'present' : 'missing');

  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  // Extract token from "Bearer <token>" format
  const token = authHeader.startsWith('Bearer ') 
    ? authHeader.slice(7) 
    : authHeader;

  console.log('Token extracted:', token ? 'yes' : 'no');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Token decoded successfully:', decoded);
    req.user = decoded;
    next();
  } catch (err) {
    console.error('Token verification failed:', err.message);
    res.status(401).json({ message: "Invalid token" });
  }
};