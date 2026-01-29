const Order = require('../models/order.model');

class OrderRepository {
  async create(data) {
    return await Order.create(data);
  }

  async findAll() {
    return await Order.findAll();
  }

  async findById(id) {
    return await Order.findByPk(id);
  }

  async update(id, data) {
    return await Order.update(data, { where: { id } });
  }

  async delete(id) {
    return await Order.destroy({ where: { id } });
  }
}

module.exports = new OrderRepository();
