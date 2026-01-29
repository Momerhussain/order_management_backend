const express = require('express');
const orderRoutes = require('./routes/order.routes');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const customerRoutes = require('./routes/customer.routes');
const errorMiddleware = require('./middlewares/error.middleware');
const { swaggerUi, specs } = require('./config/swagger');

const app = express();


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));


app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);

app.use(errorMiddleware);

module.exports = app;
