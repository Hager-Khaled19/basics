function getSecondSmallest(arr) {
  if (!arr || arr.length < 2) return null;

  let smallest = Infinity;
  let secondSmallest = Infinity;

  for (let num of arr) {
    if (num < smallest) {
      secondSmallest = smallest;
      smallest = num;
    } else if (num > smallest && num < secondSmallest) {
      secondSmallest = num;
    }
  }

  return secondSmallest === Infinity ? null : secondSmallest;
}

console.log(getSecondSmallest([1, 9, 0, 5, 4, 2])); 