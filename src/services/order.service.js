const { Customer, Order, User } = require('../models');
const { getPagination, getPagingData } = require('../utils/pagination');

class OrderRepository {
  async createOrder(data) {
    const customer = await Customer.findOne({
      where: {
        id: data.customerId,
        status: true, // must be active
        isDeleted: false, // must not be deleted
      },
    });

    if (!customer) {
      throw new Error('Customer not found or inactive/deleted');
    }

    // 2️⃣ Create order (orderNumber auto UUID)
    const order = await Order.create(data);

    return order;
  }

  async getOrders(query) {

    const { page, limit } = query;

    const { limit: pageSize, offset, currentPage } =
      getPagination(page, limit);

    const result = await Order.findAndCountAll({
      include: [
        { model: Customer, as: 'customer' },
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email'],
        },
      ],
      limit: pageSize,
      offset,
      order: [['createdAt', 'DESC']],
    });

    return getPagingData(result, currentPage, pageSize);
  }

  async findById(id) {
    const order = await Order.findByPk(id, {
      include: [
        {
          model: Customer,
          as: 'customer',
          attributes: ['id', 'name', 'email', 'status'],
          where: { status: true }, // only active customers
          required: false, // in case customer is soft deleted, still return order
        },
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    if (!order) {
      throw new Error('Order not found or deleted');
    }

    return order;
  }

  async update(id, data) {
    return await Order.update(data, { where: { id } });
  }

  async delete(id) {
    return await Order.destroy({ where: { id } });
  }
}

module.exports = new OrderRepository();
