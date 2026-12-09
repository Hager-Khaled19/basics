function getMin(arr) {
  if (!arr || arr.length === 0) return null;

  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

console.log(getMin([8, 0, 1, 5])); 