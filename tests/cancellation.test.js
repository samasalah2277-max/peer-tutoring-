const test = require('node:test');
const assert = require('node:assert');
const { cancelBooking } = require('../src/cancellation');

const HOUR = 60 * 60 * 1000;
const start = Date.UTC(2026, 11, 10, 12, 0);
const booking = { tutorId: 1, learner: 'Sama', course: 'Agile', start, end: start + HOUR, status: 'booked' };

test('cancelling 3 hours before is a normal cancellation', () => {
  assert.strictEqual(cancelBooking(booking, start - 3 * HOUR, 'Exam clash').status, 'cancelled');
});

test('cancelling exactly 2 hours before is a normal cancellation', () => {
  assert.strictEqual(cancelBooking(booking, start - 2 * HOUR, 'Sick').status, 'cancelled');
});

test('cancelling 1 hour before counts as a no-show', () => {
  assert.strictEqual(cancelBooking(booking, start - HOUR, 'Sick').status, 'no-show');
});

test('a reason is required', () => {
  assert.throws(() => cancelBooking(booking, start - 3 * HOUR, '   '), /reason/);
});
