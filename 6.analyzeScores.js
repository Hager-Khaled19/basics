function analyzeScores(scores) {
  if (!scores || scores.length === 0) return;

  let sum = 0;
  for (let score of scores) {
    sum += score;
  }

  const average = sum / scores.length;

  let aboveAverage = 0;
  let belowAverage = 0;
  let equalAverage = 0;

  for (let score of scores) {
    if (score > average) {
      aboveAverage++;
    } else if (score < average) {
      belowAverage++;
    } else {
      equalAverage++;
    }
  }

  console.log(`Above average: ${aboveAverage}`);
  console.log(`Below average: ${belowAverage}`);
  console.log(`Equal average: ${equalAverage}`);
}

analyzeScores([8, 5, 1, 3]);