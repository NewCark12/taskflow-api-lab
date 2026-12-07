const request = require('supertest');
const app = require('./server');

describe('Tasks API', () => {
  // Test 1 (POST)
  test('POST /api/tasks creates a new task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Learn Jest' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Learn Jest');
  });

  // Test 2 (GET)
  test('GET /api/tasks/1 returns status 200', async () => {
    const res = await request(app).get('/api/tasks/1');
    expect(res.statusCode).toBe(200);
  });

  // Test 3 (The Crash)
  test('GET /api/tasks/99 returns status 500', async () => {
    const res = await request(app).get('/api/tasks/99');
    expect(res.statusCode).toBe(500);
  });
});