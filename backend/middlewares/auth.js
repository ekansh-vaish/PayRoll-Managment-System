import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
 
  try {
    const token = req.cookies.token; 
     if (!token)
       { return res.status(401).json({ error: "No token provided" });
  }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

export const generateToken = (userData) =>
{
return jwt.sign(userData, process.env.JWT_SECRET);
}


export const adminMiddleware = (req, res, next) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Forbidden" });
  next();
};
