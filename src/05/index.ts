function charFreq(str: string): string {
  const count: {
    [key: string]: number;
  } = {};

  for (const ch of str) {
    if (ch >= 'a' && ch <= 'z') {
      count[ch] = (count[ch] || 0) + 1;
    }
  }

  return Object.keys(count)
    .sort()
    .map((ch) => ch + count[ch])
    .join('');
}

console.log(charFreq('aksjdhaks')); // "a2d1h1j1k2s2"
