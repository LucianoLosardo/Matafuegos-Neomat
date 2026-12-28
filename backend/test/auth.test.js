import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../src/app.js';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'clave_test_secreta';

describe('Seguridad y rutas de usuarios', () => {
  test('GET /api/health responde 200', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
  });

  test('GET /api/usuarios sin token devuelve 401', async () => {
    const res = await request(app).get('/api/usuarios');
    assert.equal(res.status, 401);
  });

  test('GET /api/usuarios con rol operador devuelve 403', async () => {
    const tokenOperador = jwt.sign(
      { id: 2, email: 'op@test.com', rol: 'operador' },
      process.env.JWT_SECRET
    );

    const res = await request(app)
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${tokenOperador}`);

    assert.equal(res.status, 403);
  });
});