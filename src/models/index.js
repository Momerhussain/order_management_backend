const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Customer = require('./customer.model')(sequelize, Sequelize);
db.User = require('./user.model')(sequelize, Sequelize);
db.Order = require('./order.model')(sequelize, Sequelize);

// Run associate methods
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;
