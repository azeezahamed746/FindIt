
function normalize(text) {
  return (text || "").toLowerCase().trim();
}

function findMatches(items) {
  const matches = [];

  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const first = items[i];
      const second = items[j];

      // Only compare Lost with Found
      if (first.type === second.type) continue;

      const firstName = normalize(first.title);
      const secondName = normalize(second.title);

      const firstCategory = normalize(first.category);
      const secondCategory = normalize(second.category);

      const firstLocation = normalize(first.location);
      const secondLocation = normalize(second.location);

      let score = 0;

      // Match item names
      if (firstName && secondName) {
        if (firstName === secondName) {
          score += 60;
        } else {
          const words = firstName.split(/\s+/);
          const commonWords = words.filter(
            (word) => word.length > 2 && secondName.includes(word)
          );

          if (commonWords.length > 0) {
            score += 30;
          }
        }
      }

      // Match categories
      if (firstCategory && firstCategory === secondCategory) {
        score += 25;
      }

      // Match locations
      if (firstLocation && firstLocation === secondLocation) {
        score += 15;
      }

      if (score >= 30) {
        matches.push({
          lostItem: first.type === "Lost" ? first : second,
          foundItem: first.type === "Found" ? first : second,
          score,
        });
      }
    }
  }

  return matches;
}

export default findMatches;
