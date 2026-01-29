const { Customer } = require('../models');
const { getPagination, getPagingData } = require('../utils/pagination');

class CustomerService {

  async create(data) {
    return await Customer.create(data);
  }

  async getAll(query) {
    const { page, limit } = query;

    const { limit: pageSize, offset, currentPage } =
      getPagination(page, limit);

    const result = await Customer.findAndCountAll({
      where: {
        isDeleted: false,
      },
      limit: pageSize,
      offset,
      order: [['createdAt', 'DESC']],
    });

    return getPagingData(result, currentPage, pageSize);
  }


  async getById(id) {
    const customer = await Customer.findByPk(id);

    if (!customer) {
      throw new Error('Customer not found');
    }

    return customer;
  }

  async update(id, data) {
    const customer = await Customer.findByPk(id);

    if (!customer) {
      throw new Error('Customer not found');
    }

    await customer.update(data);
    return customer;
  }

  async delete(id) {
    const customer = await Customer.findByPk(id);

    if (!customer) {
      throw new Error('Customer not found');
    }

  await customer.update({ status: false ,isDeleted:true});

  await customer.destroy();
    return true;
  }
}

module.exports = new CustomerService();
