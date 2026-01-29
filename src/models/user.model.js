module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, unique: true },
      password: { type: DataTypes.STRING },
      role: { type: DataTypes.STRING, defaultValue: 'user' },
      customerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      paranoid: true,
      timestamps: true,
    }
  );

  User.associate = (models) => {
    User.belongsTo(models.Customer, {
      foreignKey: 'customerId',
      as: 'customer',
    });
  };

  return User;
};
