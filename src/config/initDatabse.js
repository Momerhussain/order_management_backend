const mysql = require('mysql2/promise');
const sequelize = require('./database'); // Sequelize instance
const config = require('./config');
const logger = require('../utils/logger');

async function initDatabase() {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: config.db.host,
      user: config.db.user,
      password: config.db.password,
      port: config.db.port,
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${config.db.name}\`;`);
    logger.info(`Database '${config.db.name}' created/verified`);

    await sequelize.sync({ alter: true }); // sync tables including deletedAt
    logger.info('Tables synced successfully');
  } catch (err) {
    logger.error('DB init failed: ' + err.message);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

module.exports = initDatabase;
