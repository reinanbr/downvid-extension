import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_API, LEGACY_APIS, normalizeApiBase } from '../src/settings.js';

test('the default API is the DownVid site', () => {
  assert.equal(DEFAULT_API, 'https://downvid.reinanbr.com/api');
});

test('legacy API addresses move to the current default', () => {
  for (const old of LEGACY_APIS) {
    assert.equal(normalizeApiBase(old), DEFAULT_API);
    assert.equal(normalizeApiBase(old + '/'), DEFAULT_API);
  }
});

test('a custom API address is kept, without trailing slashes', () => {
  assert.equal(normalizeApiBase('http://localhost:8080/api/'), 'http://localhost:8080/api');
  assert.equal(normalizeApiBase(''), DEFAULT_API);
  assert.equal(normalizeApiBase(undefined), DEFAULT_API);
});
