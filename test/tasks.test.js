import request from 'supertest';
import { test, expect } from 'vitest';
import app from '../src/app.js';

test('health', async () => { await request(app).get('/api/health').expect(200); });
test('rejects invalid data and id', async () => {
  await request(app).post('/api/tasks').send({ title: '' }).expect(400);
  await request(app).get('/api/tasks/abc').expect(400);
});
test('create, read, update, delete', async () => {
  const { body } = await request(app).post('/api/tasks').send({ title: 'Test task' }).expect(201);
  const url = `/api/tasks/${body.id}`;
  await request(app).get('/api/tasks').expect(200);
  await request(app).get(url).expect(200);
  const res = await request(app).put(url).send({ status: 'COMPLETED' }).expect(200);
  expect(res.body.status).toBe('COMPLETED');
  await request(app).delete(url).expect(204);
  await request(app).get(url).expect(404);
});
