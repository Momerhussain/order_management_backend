require('dotenv').config({ path: '.env' });

const initDatabase = require('../src/config/initDatabse.js');

module.exports = async () => {
  console.log('Global test setup running...');
  process.env.NODE_ENV = 'test';
  await initDatabase();
  console.log('DB ready for tests');
};
