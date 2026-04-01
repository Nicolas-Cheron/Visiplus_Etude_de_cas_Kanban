import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';
import { createTestUser, getAuthToken, createTestColumn } from './helpers.js';
import './setup.js';

const app = createApp();

describe('Columns API', () => {
  let authToken: string;
  let userId: string;

  beforeEach(async () => {
    const user = await createTestUser();
    userId = user._id.toString();
    authToken = getAuthToken(user);
  });

  it('GET /api/columns should return 200 and an array', async () => {
    await createTestColumn('Test Column', 0, userId);
    const res = await request(app)
      .get('/api/columns')
      .set('Authorization', `Bearer ${authToken}`)
      .expect(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('POST /api/columns should create a new column', async () => {
    const res = await request(app)
      .post('/api/columns')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: 'New Column' })
      .expect(201);
    expect(res.body.data).toHaveProperty('name', 'New Column');
    expect(res.body.data).toHaveProperty('position', 0);
  });
});
