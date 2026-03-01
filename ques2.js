// 2. Create a function that determines whether a number is Oddish or Evenish. A number is Oddish if th esum of all of its digits is Odd, and a number is Evenish if the sum of all its digits is even . If a number is Oddish, return "Oddish". otherwise, return "Evenish"

function determineOddishOrEvenish(num) {
  if (!Number.isInteger(num)) {
    return "Input is not a number";
  }
  let sumOfAllItsDigits = 0;

  while (num != 0) {
    let digit = num % 10;
    // console.log("digit: ", digit);
    sumOfAllItsDigits += digit;
    num = num > 0 ? Math.floor(num / 10) : Math.ceil(num / 10);
  }
  //   console.log(sumOfAllItsDigits);

  return sumOfAllItsDigits % 2 == 0 ? "Evenish" : "Oddish";
}

console.log(determineOddishOrEvenish(-111));
// console.log(determineOddishOrEvenish("-111"));
// console.log(Math.ceil(-1 / 10));
