const { Sequelize } = require('sequelize');
const config = require('./config');
const logger = require('../utils/logger');

const sequelize = new Sequelize(
  config.db.name,
  config.db.user,
  config.db.password,
  {
    host: config.db.host,
    port: config.db.port,
    dialect: 'mysql',
    logging: false,
  }
);

// Function to sync tables (for dev/test)
sequelize.syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true }); // adds missing columns (including deletedAt)
    logger.info('Database tables synced successfully');
  } catch (err) {
    logger.error('Database sync failed: ' + err.message);
    process.exit(1);
  }
};

module.exports = sequelize;
