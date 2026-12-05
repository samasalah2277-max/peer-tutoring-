const test = require('node:test');
const assert = require('node:assert');
const { searchTutors } = require('../src/search');

const tutors = [
  { name: 'Sherwet', courses: ['Agile', 'Networks'] },
  { name: 'Judy', courses: ['Agile', 'Computer Vision'] },
  { name: 'Abrar', courses: ['AI', 'Computer Vision'] },
];

test('returns only tutors who teach the course', () => {
  const names = searchTutors(tutors, 'Computer Vision').map((t) => t.name);
  assert.deepStrictEqual(names, ['Judy', 'Abrar']);
});

test('search ignores capital letters and extra spaces', () => {
  assert.strictEqual(searchTutors(tutors, '  agile ').length, 2);
});

test('returns an empty list when nobody teaches the course', () => {
  assert.deepStrictEqual(searchTutors(tutors, 'Chemistry'), []);
});

test('returns an empty list for an empty search', () => {
  assert.deepStrictEqual(searchTutors(tutors, '   '), []);
});
