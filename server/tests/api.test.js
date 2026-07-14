import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-only-secret-with-sufficient-length';
process.env.JWT_EXPIRES_IN = '1h';
process.env.CLIENT_URL = 'http://localhost:5173';

const { createApp, default: app } = await import('../src/app.js');
const { default: Task } = await import('../src/models/Task.js');
let mongo;

const account = (suffix = 'one') => ({ name: `Developer ${suffix}`, email: `${suffix}@example.test`, password: 'Password123!' });
const register = async (suffix) => (await request(app).post('/api/auth/register').send(account(suffix))).body.data;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri('devcontext_test'));
});
beforeEach(async () => mongoose.connection.db.dropDatabase());
afterAll(async () => { await mongoose.disconnect(); await mongo.stop(); });

describe('DevContext API', () => {
  it('allows Vite requests from a private-network origin in development', async () => {
    process.env.NODE_ENV = 'development';
    const developmentApp = createApp();
    const response = await request(developmentApp)
      .options('/api/auth/login')
      .set('Origin', 'http://192.168.0.143:5173')
      .set('Access-Control-Request-Method', 'POST')
      .set('Access-Control-Request-Headers', 'content-type,authorization');
    process.env.NODE_ENV = 'test';
    expect(response.status).toBe(204);
    expect(response.headers['access-control-allow-origin']).toBe('http://192.168.0.143:5173');
  });

  it('returns a successful health response', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ success: true, message: 'DevContext API is running' });
  });

  it('registers a user with valid input', async () => {
    const response = await request(app).post('/api/auth/register').send(account());
    expect(response.status).toBe(201);
    expect(response.body.data.token).toBeTruthy();
    expect(response.body.data.user).not.toHaveProperty('password');
  });

  it('rejects login with an incorrect password', async () => {
    await request(app).post('/api/auth/register').send(account());
    const response = await request(app).post('/api/auth/login').send({ email: account().email, password: 'Incorrect123!' });
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it('rejects unauthenticated task requests', async () => {
    expect((await request(app).get('/api/tasks')).status).toBe(401);
  });

  it('allows an authenticated user to create a task', async () => {
    const { token } = await register('creator');
    const response = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'Implement a tested feature', priority: 'High' });
    expect(response.status).toBe(201);
    expect(response.body.data.title).toBe('Implement a tested feature');
  });

  it('accepts empty optional task filters', async () => {
    const { token } = await register('filters');
    const response = await request(app)
      .get('/api/tasks?search=&project=&status=&priority=&sort=creationDate&order=desc')
      .set('Authorization', `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([]);
  });

  it('prevents one user from accessing another user task', async () => {
    const first = await register('first');
    const second = await register('second');
    const created = await request(app).post('/api/tasks').set('Authorization', `Bearer ${first.token}`).send({ title: 'Private task' });
    const response = await request(app).get(`/api/tasks/${created.body.data._id}`).set('Authorization', `Bearer ${second.token}`);
    expect(response.status).toBe(404);
  });

  it('updates a context snapshot and activity history', async () => {
    const { token } = await register('context');
    const created = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'Resume this work' });
    const response = await request(app).patch(`/api/tasks/${created.body.data._id}/context`).set('Authorization', `Bearer ${token}`).send({ gitBranch: 'feature/context', nextAction: 'Write integration test' });
    expect(response.status).toBe(200);
    expect(response.body.data.contextSnapshot.nextAction).toBe('Write integration test');
    expect(response.body.data.activityHistory.at(-1).action).toBe('Context updated');
  });

  it('creates a focus session and updates task actual minutes', async () => {
    const { token } = await register('focus');
    const created = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'Focused task' });
    const taskId = created.body.data._id;
    const response = await request(app).post('/api/focus-sessions').set('Authorization', `Bearer ${token}`).send({ task: taskId, startedAt: new Date(Date.now() - 25 * 60000), endedAt: new Date(), durationMinutes: 25, note: 'Deep work' });
    expect(response.status).toBe(201);
    expect((await Task.findById(taskId)).actualMinutes).toBe(25);
  });
});
