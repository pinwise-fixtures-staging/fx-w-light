const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readArgs } = require('../src');

test('reads a name, a flag and the rest', () => {
  const args = readArgs(['-n', 'pinwise', '--dry-run', 'build', 'now']);
  assert.equal(args.name, 'pinwise');
  assert.equal(args['dry-run'], true);
  assert.deepEqual(args._, ['build', 'now']);
});

test('a missing flag is false', () => {
  assert.equal(readArgs([])['dry-run'], false);
});
