// Run with:  npm test
// No MongoDB or Supabase is needed: both are replaced by in-memory fakes.
import { test, mock, before, after } from 'node:test';
import assert from 'node:assert/strict';

process.env.ADMIN_EMAILS = 'admin@example.com';
process.env.VIP_EMAILS = 'vip@example.com';

// ---------- fakes ----------
const USERS = {
  'tok-alice': { id: 'uid-alice', email: 'alice@example.com', email_confirmed_at: '2026-01-01' },
  'tok-mallory': { id: 'uid-mallory', email: 'mallory@example.com', email_confirmed_at: '2026-01-01' },
  'tok-unconfirmed': { id: 'uid-new', email: 'alice@example.com', email_confirmed_at: null },
  'tok-vip': { id: 'uid-vip', email: 'vip@example.com', email_confirmed_at: '2026-01-01' },
  'tok-admin': { id: 'uid-admin', email: 'admin@example.com', email_confirmed_at: '2026-01-01' },
  'tok-admin-unconfirmed': { id: 'uid-fake-admin', email: 'admin@example.com', email_confirmed_at: null },
};
mock.module(new URL('../src/lib/supabase.js', import.meta.url).href, {
  exports: {
    sb: { auth: { getUser: async (token) => (USERS[token]
      ? { data: { user: USERS[token] }, error: null }
      : { data: { user: null }, error: { message: 'invalid JWT: secret-supabase-detail' } }) } },
  },
});

let db = [];
let queries = [];
const matches = (doc, filter) => Object.entries(filter).every(([k, v]) => {
  queries.push([k, v]);
  if (v && typeof v === 'object' && !(v instanceof RegExp)) {
    if ('$ne' in v) return doc[k] !== v.$ne;
    if ('$in' in v) return v.$in.includes(doc[k]);
    throw new Error('operator object reached the database: ' + JSON.stringify(v));
  }
  return v instanceof RegExp ? v.test(doc[k] || '') : doc[k] === v;
});
const chain = (rows) => Object.assign(Promise.resolve(rows), { sort: () => chain(rows), limit: () => chain(rows) });
class FakePass {
  constructor(d) { Object.assign(this, d); this._id = this._id || String(db.length + 1).padStart(24, '0'); }
  async save() { if (!db.includes(this)) db.push(this); return this; }
  static findOne(f) { const hit = db.find((d) => matches(d, f)); const q = Promise.resolve(hit || null); return Object.assign(q, { sort: () => q }); }
  static async exists(f) { return db.some((d) => matches(d, f)); }
  static async create(d) {
    if (db.some((x) => x.accessionId === d.accessionId)) throw Object.assign(new Error('dup'), { code: 11000, keyPattern: { accessionId: 1 } });
    if (d.supabaseUid && db.some((x) => x.supabaseUid === d.supabaseUid)) throw Object.assign(new Error('dup'), { code: 11000, keyPattern: { supabaseUid: 1 } });
    const p = new FakePass(d); db.push(p); return p;
  }
  static async countDocuments() { return db.length; }
  static find(f) { return chain(db.filter((d) => (f.$or ? f.$or.some((o) => matches(d, o)) : matches(d, f)))); }
  static async findByIdAndUpdate(id, patch) { const d = db.find((x) => x._id === id); return d ? Object.assign(d, patch) : null; }
}
mock.module(new URL('../src/models/ReaderPass.js', import.meta.url).href, { exports: { default: FakePass } });
mock.module(new URL('../src/models/Notice.js', import.meta.url).href, {
  exports: { default: { findOne: async () => null, findOneAndUpdate: async (_f, u) => u } },
});

const { createApp } = await import('../src/app.js');

let server, base;
before(() => new Promise((ok) => { server = createApp().listen(0, () => { base = `http://127.0.0.1:${server.address().port}`; ok(); }); }));
after(() => server.close());

const call = async (method, path, { token, body, raw } = {}) => {
  const res = await fetch(base + path, {
    method,
    headers: { ...(body || raw ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: raw ?? (body ? JSON.stringify(body) : undefined),
  });
  const text = await res.text();
  let json = null; try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: res.status, json, text };
};
const reset = () => { db = []; queries = []; };

// ---------- 1 & 2: identity ----------
test('pass routes need a signed-in user', async () => {
  reset();
  assert.equal((await call('GET', '/api/passes/me')).status, 401);
  assert.equal((await call('POST', '/api/passes/unified', { body: { name: 'x' } })).status, 401);
});

test('the old open lookup by uid and email no longer returns anything', async () => {
  reset();
  db.push(new FakePass({ accessionId: 'MUM-SU-0A4F', supabaseUid: 'uid-alice', email: 'alice@example.com', name: 'Alice', phone: '99999 99999' }));
  const r = await call('GET', '/api/passes/me/uid-alice?email=alice@example.com');
  assert.ok(r.status === 401 || r.status === 404);
  assert.ok(!r.text.includes('99999'));
});

test('a reader only ever gets their own pass', async () => {
  reset();
  db.push(new FakePass({ accessionId: 'MUM-SU-0A4F', supabaseUid: 'uid-alice', email: 'alice@example.com', name: 'Alice', phone: '123456' }));
  const mine = await call('GET', '/api/passes/me', { token: 'tok-alice' });
  assert.equal(mine.status, 200);
  assert.equal(mine.json.name, 'Alice');
  const theirs = await call('GET', '/api/passes/me', { token: 'tok-mallory' });
  assert.equal(theirs.status, 404);
  assert.equal(db[0].supabaseUid, 'uid-alice', 'Alice\'s pass must not be re-linked to Mallory');
});

test('POST /unified takes the identity from the token, not the body', async () => {
  reset();
  const r = await call('POST', '/api/passes/unified', {
    token: 'tok-mallory',
    body: { name: 'Mallory', supabaseUid: 'uid-alice', email: 'alice@example.com' },
  });
  assert.equal(r.status, 201);
  assert.equal(db[0].supabaseUid, 'uid-mallory');
  assert.equal(db[0].email, 'mallory@example.com');
});

test('an unconfirmed email cannot claim an existing pass', async () => {
  reset();
  db.push(new FakePass({ accessionId: 'MUM-SU-0A4F', supabaseUid: 'uid-alice', email: 'alice@example.com', name: 'Alice' }));
  const r = await call('GET', '/api/passes/me', { token: 'tok-unconfirmed' });
  assert.equal(r.status, 403);
  assert.equal(db[0].supabaseUid, 'uid-alice');
});

// ---------- 3: VIP ----------
test('typing the VIP name does not take the VIP pass', async () => {
  reset();
  db.push(new FakePass({ accessionId: 'MUM-SA-5777', supabaseUid: 'uid-vip', email: 'vip@example.com', name: 'Bhushan Anand Ladgaonkar', isVip: true }));
  const r = await call('POST', '/api/passes/unified', { token: 'tok-mallory', body: { name: 'Bhushan Anand Ladgaonkar' } });
  assert.equal(r.status, 201);
  assert.notEqual(r.json.accessionId, 'MUM-SA-5777');
  assert.equal(db[0].supabaseUid, 'uid-vip');
  assert.equal(db[0].email, 'vip@example.com');
});

test('the VIP email gets the VIP pass', async () => {
  reset();
  const r = await call('POST', '/api/passes/unified', { token: 'tok-vip', body: { name: 'Anything' } });
  assert.equal(r.status, 201);
  assert.equal(r.json.accessionId, 'MUM-SA-5777');
});

// ---------- 4: query injection / bad types ----------
test('object values in the body are rejected before reaching the database', async () => {
  reset();
  db.push(new FakePass({ accessionId: 'MUM-SU-0A4F', supabaseUid: 'uid-alice', name: 'Alice' }));
  for (const body of [
    { name: { $ne: null } },
    { name: 'Mallory', phone: { $gt: '' } },
    { name: 'Mallory', currentBook: ['a'] },
    { name: 'x'.repeat(81) },
  ]) {
    const r = await call('POST', '/api/passes/unified', { token: 'tok-mallory', body });
    assert.equal(r.status, 400, JSON.stringify(body));
  }
  const demo = await call('POST', '/api/passes', { body: { name: { $ne: '' } } });
  assert.equal(demo.status, 400);
  assert.equal(db.length, 1);
});

// ---------- 5: admin ----------
test('admin routes: anonymous, ordinary readers and unconfirmed look-alikes are refused', async () => {
  reset();
  assert.equal((await call('GET', '/api/admin/members')).status, 401);
  assert.equal((await call('GET', '/api/admin/members', { token: 'tok-alice' })).status, 403);
  assert.equal((await call('GET', '/api/admin/members', { token: 'tok-admin-unconfirmed' })).status, 403);
  assert.equal((await call('GET', '/api/admin/members', { token: 'tok-admin' })).status, 200);
});

test('admin inputs are validated', async () => {
  reset();
  db.push(new FakePass({ accessionId: 'MUM-SU-0A4F', name: 'Alice' }));
  const id = db[0]._id;
  assert.equal((await call('PATCH', '/api/admin/members/not-an-id/accession', { token: 'tok-admin', body: { accessionId: 'MUM-SU-0A50' } })).status, 400);
  assert.equal((await call('PATCH', `/api/admin/members/${id}/accession`, { token: 'tok-admin', body: { accessionId: { $ne: 1 } } })).status, 400);
  assert.equal((await call('PATCH', `/api/admin/members/${id}/accession`, { token: 'tok-admin', body: { accessionId: 'mum-su-0a50' } })).status, 200);
  assert.equal((await call('PUT', '/api/admin/notice', { token: 'tok-admin', body: { tag: { $ne: 1 }, message: 'hi' } })).status, 400);
  assert.equal((await call('PUT', '/api/admin/notice', { token: 'tok-admin', body: { tag: 'GAZETTE', message: 'hi', live: true } })).status, 200);
  assert.equal((await call('GET', '/api/admin/members?q=' + 'a'.repeat(51), { token: 'tok-admin' })).status, 400);
});

// ---------- 6: leaks, limits ----------
test('auth failures do not leak keys, hosts or Supabase error text', async () => {
  const r = await call('GET', '/api/admin/members', { token: 'garbage' });
  assert.equal(r.status, 401);
  assert.deepEqual(Object.keys(r.json), ['error']);
  assert.ok(!/secret-supabase|keyPrefix|debug|supabase/i.test(r.text));
});

test('unexpected errors return a generic message', async () => {
  reset();
  const original = FakePass.countDocuments;
  FakePass.countDocuments = async () => { throw new Error('mongodb+srv://user:password@cluster0 refused'); };
  const r = await call('GET', '/api/admin/members', { token: 'tok-admin' });
  FakePass.countDocuments = original;
  assert.equal(r.status, 500);
  assert.equal(r.json.error, 'Something went wrong');
  assert.ok(!r.text.includes('mongodb'));
});

test('oversized and malformed bodies are refused', async () => {
  assert.equal((await call('POST', '/api/passes', { raw: JSON.stringify({ name: 'x'.repeat(20000) }) })).status, 413);
  assert.equal((await call('POST', '/api/passes', { raw: '{not json' })).status, 400);
});

test('the open stamp machine has no VIP shortcut and is rate limited', async () => {
  reset();
  db.push(new FakePass({ accessionId: 'MUM-SA-5777', name: 'Bhushan Anand Ladgaonkar', isVip: true }));
  const vip = await call('POST', '/api/passes', { body: { name: 'Bhushan Anand Ladgaonkar' } });
  assert.equal(vip.status, 201);
  assert.notEqual(vip.json.accessionId, 'MUM-SA-5777');
  let last;
  for (let i = 0; i < 12; i++) last = await call('POST', '/api/passes', { body: { name: `Reader ${i}` } });
  assert.equal(last.status, 429);
});
