const request = require('supertest');
const app = require('../src/app');

let token;
let customerId;

beforeAll(async () => {
  // Register user (if not exists) and login
  await request(app)
    .post('/api/auth/register')
    .send({ name: 'Test', email: 'test@example.com', password: '123456' });

  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'test@example.com', password: '123456' });

  token = res.body.token;
});
describe('Order APIs', () => {
  let orderId;

  it('should create an order', async () => {
    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        quantity: 5,
        price: 100,
        customerId: customerId,
        createdBy: 1,
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');

    orderId = res.body.id;
  });

  it('should get all orders with pagination', async () => {
    const res = await request(app)
      .get('/api/orders?page=1&limit=5')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('should update an order', async () => {
    const res = await request(app)
      .put(`/api/orders/${orderId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'SHIPPED' });

    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toMatch(/updated successfully/i);
  });

  it('should soft delete an order', async () => {
    const res = await request(app)
      .delete(`/api/orders/${orderId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toMatch(/deleted successfully/i);
  });
});
