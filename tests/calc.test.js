// calc.test.js: tests for js/calc.js
// Each test says what SHOULD happen. Green = it does. Red = it doesn't.
// Add new tests at the bottom of this file.

test("30 out of 40 classes is 75%", () => {
  expect(attendancePercent(30, 40)).toBe(75);
});

test("80% is eligible", () => {
  expect(isEligible(80)).toBe(true);
});

test("50% is not eligible", () => {
  expect(isEligible(50)).toBe(false);
});

test("80 is shown as 80%", () => {
  expect(formatPercent(80)).toBe("80%");
});

test("33 out of 40: you can skip 4 more", () => {
  expect(classesYouCanBunk(33, 40)).toBe(4);
});

test("20 out of 40: attend the next 40", () => {
  expect(classesYouMustAttend(20, 40)).toBe(40);
});

// ---- Add your new tests below this line ----

test("exactly 75% is eligible", () => {
  expect(isEligible(75)).toBe(true);
});
