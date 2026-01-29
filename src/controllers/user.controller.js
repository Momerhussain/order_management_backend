const userService = require('../services/user.service');

class UserController {

async getAll(req, res, next) {
  try {
    const users = await userService.getAllUsers(req.query);

    res.json({
      status: true,
      ...users,
    });
  } catch (err) {
    next(err);
  }
}

  async getById(req, res, next) {
    try {
      const user = await userService.getUserById(req.params.id);
      res.json({ status: true, data: user });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const user = await userService.updateUser(req.params.id, req.body);
      res.json({ status: true, data: user });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      await userService.deleteUser(req.params.id);
      res.json({ status: true, message: 'User deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new UserController();
