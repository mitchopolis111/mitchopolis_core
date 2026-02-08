process.env.NODE_ENV = 'test';
process.env.COMMIT = 'test-commit';

const request = require('supertest');
const app = require('../src/app');
const pkg = require('../package.json');

describe('Version endpoint', () => {
  it('returns service metadata', async () => {
    const res = await request(app).get('/version');

    expect(res.status).toBe(200);
    expect(res.body.service).toBe(pkg.name);
    expect(res.body.version).toBe(pkg.version);
    expect(typeof res.body.node).toBe('string');
    expect(res.body.environment).toBe('test');
    expect(res.body.commit).toBe('test-commit');
    expect(typeof res.body.uptime_seconds).toBe('number');
    expect(typeof res.body.timestamp).toBe('string');
  });
});
