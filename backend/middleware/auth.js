// const jwt = require('jsonwebtoken');

// const protect = (roles = []) => {
//   return (req, res, next) => {
//     const token = req.headers.authorization?.split(' ')[1];
//     if (!token) return res.status(401).json({ message: 'Not authorized, no token' });

//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = decoded;
      
//       if (roles.length && !roles.includes(decoded.role)) {
//         return res.status(403).json({ message: 'Forbidden: Insufficient privileges' });
//       }
//       next();
//     } catch (error) {
//       res.status(401).json({ message: 'Token execution failed' });
//     }
//   };
// };



// module.exports = { protect };





import jwt from 'jsonwebtoken';

const protect = (roles = []) => {
  return (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Not authorized, no token' });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Forbidden: Insufficient privileges' });
      }
      next();
    } catch (error) {
      res.status(401).json({ message: 'Token execution failed' });
    }
  };
};

export { protect };