// tests/app.test.ts
import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';
import { sign } from 'jsonwebtoken';
import { env } from '../config/env.js';

describe('App Security Tests', () => {
  let app = createApp();
  let validToken: string;
  let invalidToken: string;

  beforeEach(() => {
    app = createApp();
  });

  beforeAll(() => {
    validToken = sign(
      { id: '507f1f77bcf86cd799439011', email: 'test@example.com' },
      env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    invalidToken = 'invalid.token.here';
  });

  describe('Public Endpoints', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
    });

    it('should include Helmet security headers', async () => {
      const response = await request(app).get('/health');
      expect(response.headers['x-powered-by']).toBeUndefined(); // Désactivé par Helmet
      expect(response.headers['x-frame-options']).toBeDefined(); // Protection clickjacking
      expect(response.headers['content-security-policy']).toBeDefined(); // CSP
    });
  });

  describe('Rate Limiting', () => {
    it('should allow 100 requests within 15 minutes', async () => {
      // Envoie 100 requêtes (limite max)
      for (let i = 0; i < 100; i++) {
        await request(app).get('/health').expect(200);
      }
    });

    it('should block the 101st request', async () => {
      // Consomme d'abord le quota des 100 requêtes
      for (let i = 0; i < 100; i++) {
        await request(app).get('/health').expect(200);
      }

      // La 101ème requête doit être bloquée
      const response = await request(app)
        .get('/health')
        .expect(429);

      expect(response.body.error).toContain('Too many requests');
    });
  });

  describe('JWT Authentication', () => {
    it('should reject requests without Authorization header', async () => {
      const response = await request(app)
        .get('/api/columns')
        .expect(401);

      expect(response.body.error).toBe('No token provided');
    });

    it('should reject requests with invalid token', async () => {
      const response = await request(app)
        .get('/api/columns')
        .set('Authorization', `Bearer ${invalidToken}`)
        .expect(401);

      expect(response.body.error).toBe('Invalid or expired token');
    });

    it('should accept requests with valid token', async () => {
      const response = await request(app)
        .get('/api/columns')
        .set('Authorization', `Bearer ${validToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Columns retrieved successfully');
    });
  });

  // 4. Test des routes inexistantes (404)
  describe('404 Handling', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/non-existent-route')
        .expect(404);

      expect(response.body.error).toBe('Route not found');
    });
  });
});
