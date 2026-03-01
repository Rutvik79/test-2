// 1. Create a function that takes an array as a parameter and returns the maximum and minimum numbers in that array

function getMaxAndMinFromArray(arr) {
  if (!Array.isArray(arr)) {
    return [NAN, NAN];
  }

  //   arr = arr.filter((ele) => Number(ele));
  //   console.log("arr: ", arr);

  if (arr.length == 0) {
    return [NAN, NAN];
  }

  const maxi = arr.reduce((acc, val) => {
    acc = acc > val ? acc : val;
    return acc;
  });
  const mini = arr.reduce((acc, val) => {
    acc = acc < val ? acc : val;
    return acc;
  });

  return [maxi, mini];
}

// console.log("type of: ", typeof "hello");

// test 1
// const arr = [1, 2, 3, 4, 5, 6];

// test 2
// const arr = [{ abc: -1 }, -2, -3, -4];

// test 3
// const arr = [0, 0, 0, 0];
//
// test 4
const arr = [-1, -1, -1, 0];

// function call and check values
const [maxi, mini] = getMaxAndMinFromArray(arr);
// console.log("hi");
console.log("Maximum number from the array is:", maxi);
console.log("Minimum number from the array is:", mini);
