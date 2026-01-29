const { v4: uuidv4 } = require('uuid');

module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define(
    'Order',
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      orderNumber: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        unique: true,
      },
      amount: { type: DataTypes.FLOAT, allowNull: false },
      status: { type: DataTypes.STRING, defaultValue: 'pending' },
      customerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      }
    },
    {
      paranoid: true,
      timestamps: true,
    }
  );

  Order.associate = (models) => {
    Order.belongsTo(models.Customer, {
      foreignKey: 'customerId',
      as: 'customer',
    });
    Order.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'user', // ✅ must match include alias
    });

  };
  

  return Order;
};
