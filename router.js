export const MIN_SCORE = 2.0;

export function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function routeQuestion(query, catalog) {
  const q = normalizeText(query);
  if (!q) {
    return { item: catalog.fallback, score: 0, matchedKeywords: [], usedFallback: true };
  }

  let best = null;
  let bestScore = 0;
  let bestMatches = [];

  for (const item of catalog.items) {
    let score = 0;
    const matches = [];
    const titleNorm = normalizeText(item.title);
    for (const kw of item.keywords) {
      const k = normalizeText(kw);
      if (q.includes(k)) {
        score += k.includes(" ") ? 3.0 : 2.0;
        matches.push(kw);
      }
    }
    for (const token of q.split(" ")) {
      if (token.length >= 4 && titleNorm.includes(token)) {
        score += 0.6;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
      bestMatches = matches;
    }
  }

  if (!best || bestScore < MIN_SCORE) {
    return { item: catalog.fallback, score: Number(bestScore.toFixed(2)), matchedKeywords: [], usedFallback: true };
  }
  return { item: best, score: Number(bestScore.toFixed(2)), matchedKeywords: bestMatches, usedFallback: false };
}
