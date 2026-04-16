const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ message: 'Access denied. No token provided.' });

  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch (ex) {
    res.status(400).json({ message: 'Invalid token.' });
  }
};

const authorize = (roles = []) => {
  if (typeof roles === 'string') {
    roles = [roles];
  }
  return [
    auth,
    (req, res, next) => {
      if (!roles.includes(req.user.role) && req.user.role !== 'Admin') {
        return res.status(403).json({ message: 'Forbidden. You do not have the required role.' });
      }
      next();
    }
  ];
};

module.exports = { auth, authorize };
