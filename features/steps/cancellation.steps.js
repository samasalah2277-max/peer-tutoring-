const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert');
const { cancelBooking } = require('../../src/cancellation');

const at = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return Date.UTC(2026, 11, 10, h, m);
};

Given('a booked session starting at {string}', function (time) {
  this.session = {
    tutorId: 1,
    learner: 'Sama',
    course: 'Agile',
    start: at(time),
    end: at(time) + 3600000,
    status: 'booked',
  };
});

When('the learner cancels at {string} with the reason {string}', function (time, reason) {
  this.result = cancelBooking(this.session, at(time), reason);
});

When('the learner cancels at {string} with an empty reason', function (time) {
  try {
    this.result = cancelBooking(this.session, at(time), '');
    this.error = null;
  } catch (e) {
    this.error = e;
  }
});

Then('the session status is {string}', function (status) {
  assert.strictEqual(this.result.status, status);
});

Then('the cancellation is rejected with {string}', function (text) {
  assert.ok(this.error, 'expected the cancellation to be rejected');
  assert.match(this.error.message, new RegExp(text));
});
