const jwt = require("jsonwebtoken");

function verifyAdmin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Access denied. No token provided."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.admin = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token."
    });
  }
}

module.exports = verifyAdmin;

// - req.headers.authorization gets the token sent by the frontend.
// - jwt.verify() checks whether the token is valid.
// - next() allows the request to continue if authentication succeeds.
// - Otherwise, the request is rejected.

// authMiddleware.js is used to protect your backend API routes so that only an authenticated admin can add, edit, or delete products.