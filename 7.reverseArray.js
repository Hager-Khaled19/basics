function reverseArray(arr) {
  if (!arr || arr.length === 0) return;

  const reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }

  console.log(reversed.join(" "));
}

reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);