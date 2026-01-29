const { User } = require('../models');
const { getPagination } = require('../utils/pagination');

class UserService {

  async getAllUsers(query) {
    const { page, limit, sortBy = 'createdAt', order = 'DESC' } = query;

    const { limit: pageSize, offset, currentPage } = getPagination(page, limit);

    const result = await User.findAndCountAll({
      attributes: { exclude: ['password'] },
      limit: pageSize,
      offset,
      order: [[sortBy, order]],
    });

    return getPagingData(result, currentPage, pageSize);
  }

  async getUserById(id) {
    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  async updateUser(id, data) {
    const user = await User.findByPk(id);

    if (!user) {
      throw new Error('User not found');
    }

    await user.update(data);

    return user;
  }

  async deleteUser(id) {
    const user = await User.findByPk(id);

    if (!user) {
      throw new Error('User not found');
    }

    await user.destroy();

    return true;
  }
}

module.exports = new UserService();
