const authService = require('../services/auth.service');

class AuthController {

  async register(req, res, next) {
    try {
      const user = await authService.register(req.body);
      
      res.status(201).json({
        status: true,
        message: 'User registered successfully',
        data: user,
      });
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const result = await authService.login(email, password);

      res.json({
        status: true,
        message: 'Login successful',
        ...result,
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthController();
