/**
 * Returns a human-readable stats message.
 *
 * Accepts either:
 *   - Two lengths directly: getStats(userPathLength, shortestPathLength)
 *   - A raw percentage number: getStats(149.35)          ← legacy backend value
 *   - An object with a percentage field: getStats({ percentage: 149.35 })
 */
function getStats(userPathOrPercentage, shortestPathLength) {
  let percentage;

  if (shortestPathLength !== undefined) {
    // Called with two lengths — most reliable, compute percentage ourselves
    percentage = (userPathOrPercentage / shortestPathLength) * 100;
  } else if (typeof userPathOrPercentage === "object" && userPathOrPercentage !== null) {
    // Backend sent an object — try common field names
    percentage =
      userPathOrPercentage.percentage ??
      userPathOrPercentage.ratio ??
      userPathOrPercentage.value ??
      100;
  } else {
    // Plain number from backend
    percentage = Number(userPathOrPercentage);
  }

  const diff = Math.round((percentage - 100) * 100) / 100;

  if (diff > 0) {
    return `Your path was ${diff}% longer than the shortest path.`;
  } else {
    return "Your path has the same length as the shortest path!";
  }
}

export default getStats;
