/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: Customer Management
 */

const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customer.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// router.use(authMiddleware);

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Get all customers (paginated)
 *     tags: [Customers]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 */
router.get('/', authMiddleware,customerController.getAll);

/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Create new customer
 *     tags: [Customers]
 */
router.post('/', customerController.create);

/**
 * @swagger
 * /api/customers/{id}:
 *   get:
 *     summary: Get customer by ID
 *     tags: [Customers]
 */
router.get('/:id', authMiddleware,customerController.getById);

/**
 * @swagger
 * /api/customers/{id}:
 *   put:
 *     summary: Update customer
 *     tags: [Customers]
 */
router.put('/:id',authMiddleware, customerController.update);

/**
 * @swagger
 * /api/customers/{id}:
 *   delete:
 *     summary: Soft delete customer
 *     tags: [Customers]
 */
router.delete('/:id', authMiddleware, customerController.delete);

module.exports = router;
