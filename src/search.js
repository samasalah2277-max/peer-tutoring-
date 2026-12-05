// US04: search tutors by course.

function normalise(text) {
  return String(text).trim().toLowerCase();
}

function searchTutors(tutors, course) {
  const wanted = normalise(course);
  if (!wanted) {
    return [];
  }
  return tutors.filter((t) => t.courses.some((c) => normalise(c) === wanted));
}

module.exports = { searchTutors };
