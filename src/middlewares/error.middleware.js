const logger = require('../utils/logger');

module.exports = (err, req, res, next) => {
  logger.error(err.message);

  // Unique constraint error
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      status: false,
      message: 'Email already exists',
    });
  }

  // Validation error
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      status: false,
      message: err.errors.map(e => e.message),
    });
  }

  return res.status(500).json({
    status: false,
    message: err.message || 'Internal Server Error',
  });
};
