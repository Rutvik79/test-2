// Create a function that takes two dates and returns the number of days between the first and second Date.

function getNumberOfDaysInBetween(day1, day2) {
  let d1 = new Date(day1);
  let d2 = new Date(day2);

  console.log("d1", d1);
  console.log("d2", d2);

  const differenceBetweenDays = Math.abs(d1 - d2);

  return Math.floor(differenceBetweenDays / (24 * 60 * 60 * 1000));
}

console.log(
  "difference in number of days: ",
  getNumberOfDaysInBetween("2025-01-20", "2026-01-20"),
);
