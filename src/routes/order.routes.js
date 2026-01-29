/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order Management
 */

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.use(authMiddleware);

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Get all orders (paginated)
 *     tags: [Orders]
 */
router.get('/', orderController.getAll);

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Create order
 *     tags: [Orders]
 */
router.post('/', orderController.create);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     tags: [Orders]
 */
router.get('/:id', orderController.getById);

/**
 * @swagger
 * /api/orders/{id}:
 *   put:
 *     summary: Update order
 *     tags: [Orders]
 */
router.put('/:id', orderController.update);

/**
 * @swagger
 * /api/orders/{id}:
 *   delete:
 *     summary: Soft delete order
 *     tags: [Orders]
 */
router.delete('/:id', orderController.delete);

module.exports = router;
