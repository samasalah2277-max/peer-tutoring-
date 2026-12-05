// Booking rules: a tutor cannot be double-booked.

function overlaps(startA, endA, startB, endB) {
  return startA < endB && endA > startB;
}

function isTutorFree(bookings, tutorId, start, end) {
  return !bookings.some(
    (b) =>
      b.tutorId === tutorId &&
      b.status !== 'cancelled' &&
      b.status !== 'no-show' &&
      overlaps(start, end, b.start, b.end)
  );
}

function createBooking(bookings, { tutorId, learner, course, start, durationMinutes }) {
  if (durationMinutes !== 30 && durationMinutes !== 60) {
    throw new Error('Session must be 30 or 60 minutes');
  }
  const end = start + durationMinutes * 60000;
  if (!isTutorFree(bookings, tutorId, start, end)) {
    throw new Error('Tutor is already booked at that time');
  }
  return { tutorId, learner, course, start, end, status: 'booked' };
}

module.exports = { overlaps, isTutorFree, createBooking };
