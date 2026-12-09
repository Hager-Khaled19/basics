function countGeneral(arr) {
  if (!arr || arr.length === 0) return;

  const uniqueNumbers = [];
  const counts = [];

  for (let num of arr) {
    const index = uniqueNumbers.indexOf(num);
    if (index === -1) {
      uniqueNumbers.push(num);
      counts.push(1);
    } else {
      counts[index]++;
    }
  }

  for (let i = 0; i < uniqueNumbers.length; i++) {
    console.log(`${uniqueNumbers[i]}->${counts[i]}`);
  }
}

countGeneral([1, 2, 3, 1, 3, 6]);