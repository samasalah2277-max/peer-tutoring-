// US06: build the profile a learner sees for a tutor.

function averageRating(ratings) {
  if (ratings.length === 0) {
    return null;
  }
  const total = ratings.reduce((sum, r) => sum + r, 0);
  return Math.round((total / ratings.length) * 10) / 10;
}

function getTutorProfile(tutor, ratings) {
  const avg = averageRating(ratings);
  return {
    name: tutor.name,
    courses: tutor.courses,
    freeSlots: tutor.slots,
    averageRating: avg,
    ratingLabel: avg === null ? 'no ratings yet' : avg + ' / 5',
  };
}

module.exports = { averageRating, getTutorProfile };
