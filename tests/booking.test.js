const test = require('node:test');
const assert = require('node:assert');
const { createBooking, isTutorFree } = require('../src/booking');

const MIN = 60000;
const base = Date.UTC(2026, 11, 10, 10, 0);
const existing = [
  { tutorId: 1, learner: 'Sama', course: 'Agile', start: base, end: base + 30 * MIN, status: 'booked' },
];

test('rejects a booking at the same time as an existing one', () => {
  assert.throws(
    () => createBooking(existing, { tutorId: 1, learner: 'Judy', course: 'Agile', start: base, durationMinutes: 30 }),
    /already booked/
  );
});

test('rejects a booking that partly overlaps', () => {
  assert.throws(
    () => createBooking(existing, { tutorId: 1, learner: 'Judy', course: 'Agile', start: base + 15 * MIN, durationMinutes: 30 }),
    /already booked/
  );
});

test('accepts a booking that starts when the other one ends', () => {
  const b = createBooking(existing, { tutorId: 1, learner: 'Judy', course: 'Agile', start: base + 30 * MIN, durationMinutes: 30 });
  assert.strictEqual(b.status, 'booked');
});

test('a cancelled booking frees the slot', () => {
  const cancelled = [{ ...existing[0], status: 'cancelled' }];
  assert.strictEqual(isTutorFree(cancelled, 1, base, base + 30 * MIN), true);
});

test('a different tutor is free at the same time', () => {
  assert.strictEqual(isTutorFree(existing, 2, base, base + 30 * MIN), true);
});

test('rejects a session that is not 30 or 60 minutes', () => {
  assert.throws(
    () => createBooking([], { tutorId: 1, learner: 'Judy', course: 'Agile', start: base, durationMinutes: 45 }),
    /30 or 60/
  );
});
