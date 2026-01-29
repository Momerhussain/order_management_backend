
module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define(
    'Customer',
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, unique: true },
      phone: { type: DataTypes.STRING },
      status: { 
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      isDeleted: { 
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      paranoid: true, // soft delete
      timestamps: true,
    }
  );

  Customer.associate = (models) => {
    Customer.hasMany(models.User, {
      foreignKey: 'customerId',
      as: 'users',
      onDelete: 'CASCADE',
    });

    Customer.hasMany(models.Order, {
      foreignKey: 'customerId',
      as: 'orders',
      onDelete: 'CASCADE',
    });
  };

  return Customer;
};
