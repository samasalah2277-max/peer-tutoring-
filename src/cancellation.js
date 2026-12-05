// Cancellation rule: under 2 hours before the start counts as a no-show.

const TWO_HOURS = 2 * 60 * 60 * 1000;

function cancelBooking(booking, now, reason) {
  if (!reason || !reason.trim()) {
    throw new Error('A reason is required');
  }
  const late = booking.start - now < TWO_HOURS;
  return { ...booking, status: late ? 'no-show' : 'cancelled', reason: reason.trim() };
}

module.exports = { TWO_HOURS, cancelBooking };
