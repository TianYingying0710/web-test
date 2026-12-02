import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

import { createApp } from '../src/app.js';

let server;
let baseUrl;

before(async () => {
  server = createApp().listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

test('/api/hello 返回 JSON 消息', async () => {
  const res = await fetch(`${baseUrl}/api/hello`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.message, 'Hello from backend');
});

test('/health 返回 ok', async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), 'ok');
});

test('/api/version 返回版本号', async () => {
  const res = await fetch(`${baseUrl}/api/version`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /^\d+\.\d+\.\d+$/);
});
