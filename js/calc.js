// calc.js: all the maths for BunkMeter.
// These functions only do calculations. They never touch the web page.
// app.js calls them, and the tests in tests/calc.test.js check them.

// Most colleges need 75% attendance to sit the exam.
const MIN_PERCENT = 75;

// What percentage of classes did you attend?
// Example: attended 30 out of 40 -> 75
function attendancePercent(attended, total) {
  return (attended / total) * 100;
}

// Are you allowed to sit the exam?
// Example: 80 -> true, 50 -> false
function isEligible(percent) {
  return percent >= MIN_PERCENT;
}

// Turn a number into text for the page.
// Example: 80 -> "80%"
function formatPercent(percent) {
  return percent + "%";
}

// How many more classes can you skip and still stay at 75%?
// Example: attended 33 out of 40 -> you can skip 4 more
function classesYouCanBunk(attended, total) {
  const skips = Math.floor((attended * 100) / MIN_PERCENT - total);
  return Math.max(0, skips);
}

// How many classes in a row must you attend to get back to 75%?
// Example: attended 20 out of 40 -> attend the next 40
function classesYouMustAttend(attended, total) {
  const needed = Math.ceil((MIN_PERCENT * total - 100 * attended) / (100 - MIN_PERCENT));
  return Math.max(0, needed);
}

// Make the functions available to the web page and to the tests.
const BunkMeter = {
  MIN_PERCENT,
  attendancePercent,
  isEligible,
  formatPercent,
  classesYouCanBunk,
  classesYouMustAttend,
};

if (typeof window !== "undefined") window.BunkMeter = BunkMeter;
if (typeof module !== "undefined") module.exports = BunkMeter;
