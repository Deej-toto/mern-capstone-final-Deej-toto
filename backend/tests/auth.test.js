const request = require('supertest');
const mongoose = require('mongoose');
let server;

beforeAll(() => {
  process.env.MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/recipeshare-test';
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'testsecret';
  server = require('../server');
});

afterAll(async () => {
  await mongoose.connection.close();
  server.close && server.close();
});

it('registers a user', async () => {
  const email = `test${Date.now()}@example.com`;
  const res = await request('http://localhost:4000').post('/api/auth/register').send({ name: 't', email, password: 'pass1234' });
  expect(res.statusCode).toBe(201);
}, 20000);
