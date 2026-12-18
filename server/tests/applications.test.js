const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const Application = require('../src/models/Application');

let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

beforeEach(async () => {
  await Application.deleteMany({});
});

const valid = { company: 'Acme', role: 'Backend Intern' };

describe('POST /api/applications', () => {
  it('creates an application with defaults', async () => {
    const res = await request(app).post('/api/applications').send(valid);
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('Applied');
    expect(await Application.countDocuments()).toBe(1);
  });

  it('rejects missing required fields', async () => {
    const res = await request(app).post('/api/applications').send({ company: 'Acme' });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('Role is required');
  });

  it('rejects an invalid status and bad URL', async () => {
    const res = await request(app)
      .post('/api/applications')
      .send({ ...valid, status: 'Ghosted', jobUrl: 'not-a-url' });
    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveLength(2);
  });

  it('returns 400 for malformed JSON', async () => {
    const res = await request(app)
      .post('/api/applications')
      .set('Content-Type', 'application/json')
      .send('{bad json');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/applications', () => {
  beforeEach(async () => {
    await Application.create([
      { company: 'Acme', role: 'Backend Intern', status: 'Applied' },
      { company: 'Globex', role: 'Frontend Dev', status: 'Interview' },
    ]);
  });

  it('lists all applications', async () => {
    const res = await request(app).get('/api/applications');
    expect(res.body).toHaveLength(2);
  });

  it('filters by status', async () => {
    const res = await request(app).get('/api/applications?status=Interview');
    expect(res.body).toHaveLength(1);
    expect(res.body[0].company).toBe('Globex');
  });

  it('searches company and role, treating input as plain text', async () => {
    expect((await request(app).get('/api/applications?q=front')).body).toHaveLength(1);
    expect((await request(app).get('/api/applications?q=.*')).body).toHaveLength(0);
  });

  it('rejects an unknown status filter', async () => {
    const res = await request(app).get('/api/applications?status=Nope');
    expect(res.status).toBe(400);
  });

  it('returns counts per status', async () => {
    const res = await request(app).get('/api/applications/stats');
    expect(res.body.total).toBe(2);
    expect(res.body.byStatus.Interview).toBe(1);
    expect(res.body.byStatus.Offer).toBe(0);
  });
});

describe('PUT / DELETE /api/applications/:id', () => {
  it('updates and validates', async () => {
    const created = await Application.create(valid);
    const ok = await request(app).put(`/api/applications/${created._id}`).send({ status: 'Offer' });
    expect(ok.status).toBe(200);
    expect(ok.body.status).toBe('Offer');

    const bad = await request(app).put(`/api/applications/${created._id}`).send({ status: 'Ghosted' });
    expect(bad.status).toBe(400);
  });

  it('returns 400 for an invalid jobUrl on update', async () => {
    const created = await Application.create(valid);
    const res = await request(app)
      .put(`/api/applications/${created._id}`)
      .send({ jobUrl: 'not-a-url' });
    expect(res.status).toBe(400);
  });

  it('returns 404 for a valid id that does not exist', async () => {
    const res = await request(app).get(`/api/applications/${new mongoose.Types.ObjectId()}`);
    expect(res.status).toBe(404);
  });

  it('returns 400 for a malformed id', async () => {
    const res = await request(app).get('/api/applications/123');
    expect(res.status).toBe(400);
  });

  it('deletes an application', async () => {
    const created = await Application.create(valid);
    const res = await request(app).delete(`/api/applications/${created._id}`);
    expect(res.status).toBe(204);
    expect(await Application.countDocuments()).toBe(0);
  });
});
