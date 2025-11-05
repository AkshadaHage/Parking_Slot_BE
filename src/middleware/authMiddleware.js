const jwt = require("jsonwebtoken");
const JWT_SECRET = "supersecretkey123"; 

// Verify token
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = decoded;
    next();
    
  });
}

// Allow only admin
function isAdmin(req, res, next) {
  if (req.user.role !== "admin")
    return res.status(403).json({ error: "Access denied. Admins only." });
  next();
}

// Allow only normal user
function isUser(req, res, next) {
  if (req.user.role !== "user")
    return res.status(403).json({ error: "Access denied. Users only." });
  next();
}

function isUserOrAdmin(req, res, next) {
  const role = req.user.role?.toLowerCase();
  if (role !== "user" && role !== "admin")
    return res.status(403).json({ error: "Access denied." });
  next();
}


module.exports = { verifyToken, isAdmin, isUser, isUserOrAdmin };
