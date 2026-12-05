import test from 'node:test';
import assert from 'node:assert/strict';
import { slug } from '../src/slug.js';

test('lower-cases and hyphenates', () => {
  assert.equal(slug('Hello World'), 'hello-world');
});

test('collapses punctuation', () => {
  assert.equal(slug('  A -- B!  '), 'a-b');
});

test('cuts at maxLength', () => {
  assert.equal(slug('Hello World', 5), 'hello');
});

test('never ends in a hyphen after cutting', () => {
  assert.equal(slug('Hello World', 6), 'hello');
});
