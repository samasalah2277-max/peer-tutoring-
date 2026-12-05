const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert');
const { createBooking } = require('../../src/booking');

const at = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return Date.UTC(2026, 11, 10, h, m);
};

Given('tutor {int} is booked at {string} for {int} minutes', function (tutorId, time, minutes) {
  this.bookings = [
    { tutorId, learner: 'Existing', course: 'Agile', start: at(time), end: at(time) + minutes * 60000, status: 'booked' },
  ];
});

When('a learner requests tutor {int} at {string} for {int} minutes', function (tutorId, time, minutes) {
  try {
    this.result = createBooking(this.bookings, {
      tutorId,
      learner: 'Sama',
      course: 'Agile',
      start: at(time),
      durationMinutes: minutes,
    });
    this.error = null;
  } catch (e) {
    this.error = e;
  }
});

Then('the booking is rejected with {string}', function (text) {
  assert.ok(this.error, 'expected the booking to be rejected');
  assert.match(this.error.message, new RegExp(text));
});

Then('the booking is accepted', function () {
  assert.strictEqual(this.error, null);
  assert.strictEqual(this.result.status, 'booked');
});
