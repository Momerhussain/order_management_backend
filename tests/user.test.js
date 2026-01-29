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

describe('User APIs', () => {
  it('should get all users', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('should get a user by id', async () => {
    const res = await request(app)
      .get('/api/users/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toHaveProperty('id', 1);
  });

  it('should update a user', async () => {
    const res = await request(app)
      .put('/api/users/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Name' });

    expect(res.statusCode).toEqual(200);
    expect(res.body.data.name).toBe('Updated Name');
  });

  it('should soft delete a user', async () => {
    const res = await request(app)
      .delete('/api/users/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toMatch(/deleted successfully/i);
  });
});
