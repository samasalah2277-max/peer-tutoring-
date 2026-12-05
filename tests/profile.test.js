const test = require('node:test');
const assert = require('node:assert');
const { averageRating, getTutorProfile } = require('../src/profile');

const tutor = { name: 'Amany', courses: ['AI', 'Networks'], slots: [{ start: 1, end: 2 }] };

test('average of several ratings is rounded to one decimal', () => {
  assert.strictEqual(averageRating([5, 4, 4]), 4.3);
});

test('no ratings gives null', () => {
  assert.strictEqual(averageRating([]), null);
});

test('profile shows courses, free slots and the rating', () => {
  const p = getTutorProfile(tutor, [5, 4]);
  assert.deepStrictEqual(p.courses, ['AI', 'Networks']);
  assert.strictEqual(p.freeSlots.length, 1);
  assert.strictEqual(p.ratingLabel, '4.5 / 5');
});

test('profile says "no ratings yet" when there are none', () => {
  assert.strictEqual(getTutorProfile(tutor, []).ratingLabel, 'no ratings yet');
});
