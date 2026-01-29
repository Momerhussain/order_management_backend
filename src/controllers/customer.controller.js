const customerService = require('../services/customer.service');

class CustomerController {

  async create(req, res, next) {
    try {
      const customer = await customerService.create(req.body);
      res.status(201).json({ status: true, data: customer });
    } catch (err) {
      next(err);
    }
  }

async getAll(req, res, next) {
  try {
    const customers = await customerService.getAll(req.query);

    res.json({
      status: true,
      ...customers,
    });
  } catch (err) {
    next(err);
  }
}

  async getById(req, res, next) {
    try {
      const customer = await customerService.getById(req.params.id);
      res.json({ status: true, data: customer });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const customer = await customerService.update(req.params.id, req.body);
      res.json({ status: true, message: 'Customer updated successfully', data: customer });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      await customerService.delete(req.params.id);
      res.json({ status: true, message: 'Customer deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new CustomerController();
