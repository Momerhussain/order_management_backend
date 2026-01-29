const jwt = require('jsonwebtoken');

const SECRET = 'supersecret';

module.exports = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return res.status(401).json({status:false, message: 'Unauthorize access' });
  }

  const token = header.split(' ')[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ status:false, message: 'Invalid token' });
  }
};
