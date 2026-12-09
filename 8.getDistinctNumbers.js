function getDistinctNumbers(arr) {
  if (!arr || arr.length === 0) return;

  const distinct = [];
  for (let num of arr) {
    if (!distinct.includes(num)) {
      distinct.push(num);
    }
  }

  console.log(`The number of distinct numbers is ${distinct.length}`);
  console.log(`The distinct numbers are: ${distinct.join(" ")}`);
}

getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);