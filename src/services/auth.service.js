const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Customer } = require('../models');

const SECRET = process.env.JWT_SECRET || 'supersecret';

class AuthService {

  async register(data) {
    console.log(data);
    
    const customer = await Customer.findOne({
      where: {
        id: data.customerId,
        status: true,
      },
    });

    if (!customer) {
      throw new Error('Customer not found or is deleted/inactive');
    }

    const existingUser = await User.findOne({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role || 'USER',
      customerId: data.customerId,
    });

    return user;
  }

  async login(email, password) {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      SECRET,
      { expiresIn: '1d' }
    );

    return { token };
  }
}

module.exports = new AuthService();
