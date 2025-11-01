// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  // TEMP: Bypass auth
  next();
};

module.exports = { protect };
