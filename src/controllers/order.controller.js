const orderService = require('../services/order.service');
const logger = require('../utils/logger');

class OrderController {
  async create(req, res, next) {
    try {
          const orderData = {
      ...req.body,
      userId: req.user.id, 
    };
      const order = await orderService.createOrder(orderData);
      logger.info(`Order created with ID ${order.id}`);
      res.status(201).json(order);
    } catch (error) {
      next(error);
    }
  }

async getAll(req, res, next) {
  try {
    const orders = await orderService.getOrders(req.query);

    res.json({
      status: true,
      ...orders,
    });
  } catch (err) {
    next(err);
  }
}


  async getById(req, res, next) {
    try {
      const order = await orderService.findById(req.params.id);
      res.json(order);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      await orderService.updateOrder(req.params.id, req.body);
      res.json({ message: 'Order updated successfully' });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await orderService.deleteOrder(req.params.id);
      res.json({ message: 'Order deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OrderController();
