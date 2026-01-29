const request = require('supertest');
const app = require('../src/app');

let token;

beforeAll(async () => {
  // Register user (if not exists) and login
  await request(app)
    .post('/api/auth/register')
    .send({ name: 'Test', email: 'test@example.com', password: '123456' });

  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'test@example.com', password: 'password123' });
  console.log(res.body);
  
  token = res.body.token;
});

describe('Customer APIs', () => {
  let customerId;

  it('should create a new customer', async () => {
    const res = await request(app)
      .post('/api/customers')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'John Doe', email: 'john@example.com' });

    expect(res.statusCode).toEqual(201);
    expect(res.body.data).toHaveProperty('id');

    customerId = res.body.data.id;
  });

  it('should get all customers', async () => {
    const res = await request(app)
      .get('/api/customers?page=1&limit=5')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('should update a customer', async () => {
    const res = await request(app)
      .put(`/api/customers/${customerId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ phone: '1234567890' });

    expect(res.statusCode).toEqual(200);
    expect(res.body.data.phone).toBe('1234567890');
  });

  it('should soft delete a customer', async () => {
    const res = await request(app)
      .delete(`/api/customers/${customerId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toMatch(/deleted successfully/i);
  });
});
