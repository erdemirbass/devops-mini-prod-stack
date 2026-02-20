const request = require('supertest');
const app = require('../src/server');

describe('API', () => {
  it('GET /health should return status ok', async () => {
    const response = await request(app).get('/health');

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('GET / should return welcome payload', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ message: 'mini-prod api is running' });
  });
});