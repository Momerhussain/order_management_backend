const app = require('./app');
const config = require('./config/config');
const sequelize = require('./config/database');
const initDatabase = require('./config/initDatabse');
const logger = require('./utils/logger');
require('./models'); // load associations

async function startServer() {
  try {
    // 1️⃣ Create DB if not exists
    await initDatabase();
    

    // 2️⃣ Sync tables
    await sequelize.sync();
    // await sequelize.sync({ force: true });


    // 3️⃣ Start server
    app.listen(config.port, () => {
      logger.info(`Server running on port ${config.port}`);
    });

  } catch (error) {
    logger.error('Server failed to start: ' + error.message);
  }
}

startServer();